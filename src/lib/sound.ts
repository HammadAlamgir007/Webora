"use client";

export type ClickSoundVoice =
  | "tap"
  | "key"
  | "pop"
  | "remove"
  | "copy"
  | "launch"
  | "success"
  | "error";

const STORAGE_KEY = "siftly_sound_muted";
const CHANGE_EVENT = "siftly-sound-change";

let sharedCtx: AudioContext | null = null;
let sharedBus: GainNode | null = null;
let sharedNoiseBuffer: AudioBuffer | null = null;
let cachedMuted: boolean | null = null;
let audioUnlocked = false;

function readStoredMuted(): boolean {
  if (typeof window === "undefined") return false;
  if (cachedMuted !== null) return cachedMuted;
  try {
    cachedMuted = window.localStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    cachedMuted = false;
  }
  return cachedMuted;
}

export function isSoundMuted(): boolean {
  return readStoredMuted();
}

export function setSoundMuted(muted: boolean): void {
  cachedMuted = muted;
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(STORAGE_KEY, muted ? "1" : "0");
  } catch {
    // Ignore storage quota or private-mode restrictions.
  }
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function toggleSoundMuted(): boolean {
  const next = !isSoundMuted();
  setSoundMuted(next);
  // Confirm both muting and unmuting gently so the toggle feels responsive.
  playToggleSound(!next, true);
  return next;
}

export function subscribeSoundState(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    cachedMuted = null;
    onStoreChange();
  };
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctor =
    window.AudioContext ??
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctor) return null;

  if (!sharedCtx || sharedCtx.state === "closed") {
    sharedCtx = new Ctor();
    sharedBus = null;
    sharedNoiseBuffer = null;
    audioUnlocked = false;
  }
  return sharedCtx;
}

/**
 * Shared mastering bus: gently rolls off harsh digital upper harmonics, adds
 * velvet warmth above 2 kHz, and smooths peaks so interactions stay calm and
 * fatigue-free on laptop speakers, phones, and headphones.
 */
function getAudioBus(ctx: AudioContext): AudioNode {
  if (sharedBus && sharedBus.context === ctx) return sharedBus;

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.78, ctx.currentTime);

  const warmShelf = ctx.createBiquadFilter();
  warmShelf.type = "highshelf";
  warmShelf.frequency.setValueAtTime(2100, ctx.currentTime);
  warmShelf.gain.setValueAtTime(-3.5, ctx.currentTime);

  const silkFilter = ctx.createBiquadFilter();
  silkFilter.type = "lowpass";
  silkFilter.frequency.setValueAtTime(3600, ctx.currentTime);
  silkFilter.Q.setValueAtTime(0.55, ctx.currentTime);

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-18, ctx.currentTime);
  compressor.knee.setValueAtTime(16, ctx.currentTime);
  compressor.ratio.setValueAtTime(3.5, ctx.currentTime);
  compressor.attack.setValueAtTime(0.004, ctx.currentTime);
  compressor.release.setValueAtTime(0.12, ctx.currentTime);

  master.connect(warmShelf);
  warmShelf.connect(silkFilter);
  silkFilter.connect(compressor);
  compressor.connect(ctx.destination);
  sharedBus = master;
  return master;
}

/**
 * Generates soft pink noise (rather than harsh white noise) so brushed-felt
 * and silk-air transients sound natural and soothing.
 */
function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedNoiseBuffer;
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * 0.3));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);

  let b0 = 0;
  let b1 = 0;
  let b2 = 0;
  let b3 = 0;
  let b4 = 0;
  let b5 = 0;
  let b6 = 0;

  for (let i = 0; i < length; i += 1) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.969 * b2 + white * 0.153852;
    b3 = 0.8665 * b3 + white * 0.3104856;
    b4 = 0.55 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.016898;
    const pink = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
    channel[i] = Math.max(-1, Math.min(1, pink));
  }

  sharedNoiseBuffer = buffer;
  return buffer;
}

/**
 * Unlocks Web Audio cleanly on the first user gesture (required by iOS Safari,
 * Chromium, and Windows Edge autoplay policies so gentle touches never drop).
 */
export function unlockAudio(): void {
  if (typeof navigator !== "undefined") {
    try {
      const session = (navigator as { audioSession?: { type: string } }).audioSession;
      if (session && session.type !== "ambient") {
        session.type = "ambient";
      }
    } catch {
      // Ignore browsers without AudioSession API.
    }
  }

  const ctx = getAudioContext();
  if (!ctx) return;

  if (!audioUnlocked) {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const src = ctx.createBufferSource();
      src.buffer = buffer;
      src.connect(ctx.destination);
      src.start(0);
      audioUnlocked = true;
    } catch {
      // Ignore WebKit unlock edge cases before first gesture.
    }
  }

  // iOS Safari also uses `"interrupted"` in addition to `"suspended"`.
  if (ctx.state !== "running") {
    ctx.resume().catch(() => {});
  }
}

function withRunningAudio(render: (ctx: AudioContext, bus: AudioNode) => void): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === "running") {
    render(ctx, getAudioBus(ctx));
    return;
  }

  const queuedAt = typeof performance !== "undefined" ? performance.now() : 0;
  ctx
    .resume()
    .then(() => {
      if (typeof performance !== "undefined" && performance.now() - queuedAt > 250) {
        return;
      }
      if (sharedCtx === ctx && ctx.state === "running") {
        render(ctx, getAudioBus(ctx));
      }
    })
    .catch(() => {});
}

function microPitch(variance = 0.012): number {
  return 1 - variance + Math.random() * variance * 2;
}

function scheduleSilkBrush({
  ctx,
  bus,
  startAt,
  centerHz,
  q,
  durationSec,
  attackSec = 0.004,
  gainPeak,
  sweepToHz,
}: {
  ctx: AudioContext;
  bus: AudioNode;
  startAt: number;
  centerHz: number;
  q: number;
  durationSec: number;
  attackSec?: number;
  gainPeak: number;
  sweepToHz?: number;
}) {
  const src = ctx.createBufferSource();
  src.buffer = getNoiseBuffer(ctx);

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(centerHz, startAt);
  if (sweepToHz) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(120, sweepToHz),
      startAt + durationSec
    );
  }
  filter.Q.setValueAtTime(q, startAt);

  const attackEnd = startAt + Math.min(attackSec, durationSec * 0.35);
  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(gainPeak, attackEnd);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(bus);

  src.start(startAt);
  src.stop(startAt + durationSec + 0.02);
}

function scheduleWarmTone({
  ctx,
  bus,
  startAt,
  startHz,
  endHz,
  durationSec,
  attackSec = 0.006,
  gainPeak,
  type = "sine",
  lowpassHz,
}: {
  ctx: AudioContext;
  bus: AudioNode;
  startAt: number;
  startHz: number;
  endHz: number;
  durationSec: number;
  attackSec?: number;
  gainPeak: number;
  type?: OscillatorType;
  lowpassHz?: number;
}) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startHz, startAt);
  osc.frequency.exponentialRampToValueAtTime(
    Math.max(40, endHz),
    startAt + durationSec
  );

  const attackEnd = startAt + Math.min(attackSec, durationSec * 0.35);
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(gainPeak, attackEnd);
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  if (lowpassHz) {
    const filter = ctx.createBiquadFilter();
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(lowpassHz, startAt);
    osc.connect(filter);
    filter.connect(gain);
  } else {
    osc.connect(gain);
  }

  gain.connect(bus);
  osc.start(startAt);
  osc.stop(startAt + durationSec + 0.025);
}

/**
 * Plays a smooth, soothing, musical UI sound tailored to the action's meaning:
 * - `tap`: cushioned wooden pebble touch (buttons, cards, internal links)
 * - `key`: light velvet tab/filter tap (navigation, pills, selects)
 * - `pop`: calm rising dewdrop pearl (saving bookmarks, adding items)
 * - `remove`: gentle settling descent (unsaving, clearing filters, removing)
 * - `copy`: twin celesta sparkle chime (copying code, sharing links)
 * - `launch`: airy ascending fifth breeze (visiting external sites, search submit)
 * - `success`: comforting C-major chord bloom (submitting forms, verified completion)
 * - `error`: gentle muted low woody double-tap (soft validation nudge)
 */
export function playClickSound(voice: ClickSoundVoice = "tap"): void {
  if (isSoundMuted()) return;
  try {
    unlockAudio();
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      const pitch = microPitch();

      if (voice === "key") {
        // Silky lubricated velvet key: warm mid pitch + quiet woody body
        scheduleSilkBrush({
          ctx,
          bus,
          startAt: now,
          centerHz: 920,
          q: 1.0,
          durationSec: 0.009,
          attackSec: 0.003,
          gainPeak: 0.026,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 493.88 * pitch,
          endHz: 440 * pitch,
          durationSec: 0.056,
          attackSec: 0.0045,
          gainPeak: 0.17,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 246.94 * pitch,
          endHz: 220 * pitch,
          durationSec: 0.042,
          attackSec: 0.004,
          gainPeak: 0.075,
        });
        return;
      }

      if (voice === "pop") {
        // Calm dewdrop pearl bloom: smooth upward curve + subtle octave air
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 392 * pitch,
          endHz: 587.33 * pitch,
          durationSec: 0.09,
          attackSec: 0.006,
          gainPeak: 0.19,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 784 * pitch,
          endHz: 1046.5 * pitch,
          durationSec: 0.046,
          attackSec: 0.005,
          gainPeak: 0.036,
        });
        return;
      }

      if (voice === "remove") {
        // Soft exhaling settle: descending fourth + grounding warmth
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 493.88,
          endHz: 329.63,
          durationSec: 0.078,
          attackSec: 0.006,
          gainPeak: 0.15,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 246.94,
          endHz: 196,
          durationSec: 0.054,
          attackSec: 0.005,
          gainPeak: 0.06,
        });
        return;
      }

      if (voice === "copy") {
        // Light twin celesta pearl chime (D5 -> A5)
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 587.33,
          endHz: 592,
          durationSec: 0.09,
          attackSec: 0.006,
          gainPeak: 0.13,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 1174.66,
          endHz: 1180,
          durationSec: 0.045,
          attackSec: 0.005,
          gainPeak: 0.025,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.045,
          startHz: 880,
          endHz: 886,
          durationSec: 0.145,
          attackSec: 0.007,
          gainPeak: 0.12,
        });
        return;
      }

      if (voice === "launch") {
        // Airy outward fifth bloom for external links and search navigation
        scheduleSilkBrush({
          ctx,
          bus,
          startAt: now,
          centerHz: 340,
          sweepToHz: 920,
          q: 0.85,
          durationSec: 0.11,
          attackSec: 0.018,
          gainPeak: 0.042,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 523.25,
          endHz: 528,
          durationSec: 0.105,
          attackSec: 0.009,
          gainPeak: 0.12,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.036,
          startHz: 783.99,
          endHz: 790,
          durationSec: 0.145,
          attackSec: 0.01,
          gainPeak: 0.12,
        });
        return;
      }

      if (voice === "success") {
        // Peaceful C-major chord bloom for completed submissions & verification
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 261.63,
          endHz: 261.63,
          durationSec: 0.21,
          attackSec: 0.014,
          gainPeak: 0.065,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 523.25,
          endHz: 526,
          durationSec: 0.16,
          attackSec: 0.009,
          gainPeak: 0.12,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.048,
          startHz: 659.25,
          endHz: 663,
          durationSec: 0.19,
          attackSec: 0.01,
          gainPeak: 0.12,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.096,
          startHz: 783.99,
          endHz: 788,
          durationSec: 0.24,
          attackSec: 0.012,
          gainPeak: 0.13,
        });
        return;
      }

      if (voice === "error") {
        // Calm muted low woody double-tap (informative, never startling)
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 246.94,
          endHz: 220,
          durationSec: 0.068,
          attackSec: 0.006,
          gainPeak: 0.13,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.065,
          startHz: 196,
          endHz: 174.61,
          durationSec: 0.095,
          attackSec: 0.006,
          gainPeak: 0.12,
        });
        return;
      }

      // Default `tap`: smooth resonant river-pebble & felt marimba touch
      scheduleSilkBrush({
        ctx,
        bus,
        startAt: now,
        centerHz: 760,
        q: 0.85,
        durationSec: 0.012,
        attackSec: 0.003,
        gainPeak: 0.036,
      });
      scheduleWarmTone({
        ctx,
        bus,
        startAt: now,
        startHz: 392 * pitch,
        endHz: 349.23 * pitch,
        durationSec: 0.082,
        attackSec: 0.0055,
        gainPeak: 0.22,
      });
      scheduleWarmTone({
        ctx,
        bus,
        startAt: now,
        startHz: 784 * pitch,
        endHz: 698.46 * pitch,
        durationSec: 0.036,
        attackSec: 0.004,
        gainPeak: 0.048,
      });
    });
  } catch {
    // Ignore audio synthesis errors on locked browsers.
  }
}

export function playSuccessSound(): void {
  playClickSound("success");
}

export function playErrorSound(): void {
  playClickSound("error");
}

export function playCopySound(): void {
  playClickSound("copy");
}

/**
 * Plays a calm open/close interval when toggling sound, drawers, or modals.
 * `bypassMute` ensures muting/unmuting always confirms its state change gently.
 */
export function playToggleSound(active = true, bypassMute = false): void {
  if (!bypassMute && isSoundMuted()) return;
  try {
    unlockAudio();
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      if (active) {
        scheduleSilkBrush({
          ctx,
          bus,
          startAt: now,
          centerHz: 760,
          q: 0.9,
          durationSec: 0.011,
          attackSec: 0.004,
          gainPeak: 0.025,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 523.25,
          endHz: 528,
          durationSec: 0.082,
          attackSec: 0.007,
          gainPeak: 0.13,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.042,
          startHz: 783.99,
          endHz: 790,
          durationSec: 0.145,
          attackSec: 0.008,
          gainPeak: 0.14,
        });
      } else {
        scheduleSilkBrush({
          ctx,
          bus,
          startAt: now,
          centerHz: 540,
          q: 0.9,
          durationSec: 0.011,
          attackSec: 0.004,
          gainPeak: 0.022,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now,
          startHz: 440,
          endHz: 432,
          durationSec: 0.065,
          attackSec: 0.007,
          gainPeak: 0.13,
        });
        scheduleWarmTone({
          ctx,
          bus,
          startAt: now + 0.036,
          startHz: 293.66,
          endHz: 288,
          durationSec: 0.115,
          attackSec: 0.007,
          gainPeak: 0.11,
        });
      }
    });
  } catch {
    // Ignore audio synthesis errors.
  }
}

/** Whisper-soft linen breeze & quiet pentatonic glow on page navigation. */
export function playTransitionSound(): void {
  if (isSoundMuted()) return;
  try {
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      scheduleSilkBrush({
        ctx,
        bus,
        startAt: now,
        centerHz: 320,
        sweepToHz: 780,
        q: 0.85,
        durationSec: 0.135,
        attackSec: 0.022,
        gainPeak: 0.04,
      });
      scheduleWarmTone({
        ctx,
        bus,
        startAt: now,
        startHz: 392,
        endHz: 396,
        durationSec: 0.13,
        attackSec: 0.014,
        gainPeak: 0.07,
      });
      scheduleWarmTone({
        ctx,
        bus,
        startAt: now + 0.038,
        startHz: 587.33,
        endHz: 593,
        durationSec: 0.175,
        attackSec: 0.016,
        gainPeak: 0.075,
      });
    });
  } catch {
    // Ignore audio synthesis errors.
  }
}
