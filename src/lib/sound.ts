"use client";

export type ClickSoundVoice = "tap" | "key" | "pop";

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
  // Give clear tactile confirmation both when muting and unmuting.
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

function getAudioBus(ctx: AudioContext): AudioNode {
  if (sharedBus && sharedBus.context === ctx) return sharedBus;

  const compressor = ctx.createDynamicsCompressor();
  compressor.threshold.setValueAtTime(-14, ctx.currentTime);
  compressor.knee.setValueAtTime(12, ctx.currentTime);
  compressor.ratio.setValueAtTime(6, ctx.currentTime);
  compressor.attack.setValueAtTime(0.002, ctx.currentTime);
  compressor.release.setValueAtTime(0.08, ctx.currentTime);

  const master = ctx.createGain();
  master.gain.setValueAtTime(0.9, ctx.currentTime);

  master.connect(compressor);
  compressor.connect(ctx.destination);
  sharedBus = master;
  return master;
}

function getNoiseBuffer(ctx: AudioContext): AudioBuffer {
  if (sharedNoiseBuffer && sharedNoiseBuffer.sampleRate === ctx.sampleRate) {
    return sharedNoiseBuffer;
  }
  const length = Math.max(1, Math.floor(ctx.sampleRate * 0.25));
  const buffer = ctx.createBuffer(1, length, ctx.sampleRate);
  const channel = buffer.getChannelData(0);
  for (let i = 0; i < length; i += 1) {
    channel[i] = Math.random() * 2 - 1;
  }
  sharedNoiseBuffer = buffer;
  return buffer;
}

/**
 * Unlocks Web Audio cleanly on the first user gesture (required by iOS Safari,
 * Chromium, and Windows Edge autoplay policies so short taps never get dropped).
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

function scheduleNoiseSnap({
  ctx,
  bus,
  startAt,
  centerHz,
  q,
  durationSec,
  gainPeak,
  sweepToHz,
}: {
  ctx: AudioContext;
  bus: AudioNode;
  startAt: number;
  centerHz: number;
  q: number;
  durationSec: number;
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

  const gain = ctx.createGain();
  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(gainPeak, startAt + Math.min(0.002, durationSec * 0.25));
  gain.gain.exponentialRampToValueAtTime(0.0001, startAt + durationSec);

  src.connect(filter);
  filter.connect(gain);
  gain.connect(bus);

  src.start(startAt);
  src.stop(startAt + durationSec + 0.01);
}

function scheduleTone({
  ctx,
  bus,
  startAt,
  startHz,
  endHz,
  durationSec,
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
  gainPeak: number;
  type?: OscillatorType;
  lowpassHz?: number;
}) {
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startHz, startAt);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), startAt + durationSec);

  gain.gain.setValueAtTime(0.0001, startAt);
  gain.gain.linearRampToValueAtTime(gainPeak, startAt + Math.min(0.003, durationSec * 0.2));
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
  osc.stop(startAt + durationSec + 0.015);
}

/**
 * Plays an iPhone-inspired tactile UI click (`tap`, `key`, or `pop`).
 * Modeled on iOS Tock / keyboard tap transients with fast damped woody body.
 */
export function playClickSound(voice: ClickSoundVoice = "tap"): void {
  if (isSoundMuted()) return;
  try {
    unlockAudio();
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      if (voice === "key") {
        // iPhone keyboard key tap: crisp high attack + short woody body
        scheduleNoiseSnap({
          ctx,
          bus,
          startAt: now,
          centerHz: 3200,
          q: 2.0,
          durationSec: 0.005,
          gainPeak: 0.34,
        });
        scheduleTone({
          ctx,
          bus,
          startAt: now,
          startHz: 1620,
          endHz: 700,
          durationSec: 0.012,
          gainPeak: 0.24,
          type: "sine",
        });
        return;
      }

      if (voice === "pop") {
        // iOS haptic bubble pop for cards, saves, and selections
        scheduleNoiseSnap({
          ctx,
          bus,
          startAt: now,
          centerHz: 2300,
          q: 1.5,
          durationSec: 0.004,
          gainPeak: 0.18,
        });
        scheduleTone({
          ctx,
          bus,
          startAt: now,
          startHz: 520,
          endHz: 1140,
          durationSec: 0.026,
          gainPeak: 0.24,
          type: "sine",
        });
        return;
      }

      // Signature iPhone Tock / glass button tap
      scheduleNoiseSnap({
        ctx,
        bus,
        startAt: now,
        centerHz: 2550,
        q: 1.7,
        durationSec: 0.006,
        gainPeak: 0.38,
      });
      scheduleTone({
        ctx,
        bus,
        startAt: now,
        startHz: 1320,
        endHz: 510,
        durationSec: 0.016,
        gainPeak: 0.3,
        type: "triangle",
        lowpassHz: 2600,
      });
    });
  } catch {
    // Ignore audio synthesis errors on locked browsers.
  }
}

/**
 * Plays an iPhone switch/lock sound when toggling sound, modals, or command palette.
 * `bypassMute` ensures toggling the mute button confirms both on and off states.
 */
export function playToggleSound(active = true, bypassMute = false): void {
  if (!bypassMute && isSoundMuted()) return;
  try {
    unlockAudio();
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      if (active) {
        scheduleNoiseSnap({
          ctx,
          bus,
          startAt: now,
          centerHz: 2900,
          q: 1.8,
          durationSec: 0.005,
          gainPeak: 0.26,
        });
        scheduleTone({
          ctx,
          bus,
          startAt: now,
          startHz: 880,
          endHz: 910,
          durationSec: 0.055,
          gainPeak: 0.18,
          type: "sine",
        });
        scheduleTone({
          ctx,
          bus,
          startAt: now + 0.036,
          startHz: 1318.5,
          endHz: 1340,
          durationSec: 0.11,
          gainPeak: 0.2,
          type: "sine",
        });
      } else {
        // Tactile iPhone lock-down click when muting or dismissing
        scheduleNoiseSnap({
          ctx,
          bus,
          startAt: now,
          centerHz: 1950,
          q: 1.5,
          durationSec: 0.006,
          gainPeak: 0.28,
        });
        scheduleTone({
          ctx,
          bus,
          startAt: now,
          startHz: 680,
          endHz: 330,
          durationSec: 0.036,
          gainPeak: 0.22,
          type: "triangle",
          lowpassHz: 1800,
        });
      }
    });
  } catch {
    // Ignore audio synthesis errors.
  }
}

/** Airy iOS navigation transition whoosh & subtle glass chime on route changes. */
export function playTransitionSound(): void {
  if (isSoundMuted()) return;
  try {
    withRunningAudio((ctx, bus) => {
      const now = ctx.currentTime;
      scheduleNoiseSnap({
        ctx,
        bus,
        startAt: now,
        centerHz: 560,
        sweepToHz: 1550,
        q: 1.1,
        durationSec: 0.11,
        gainPeak: 0.12,
      });
      scheduleTone({
        ctx,
        bus,
        startAt: now,
        startHz: 587.33,
        endHz: 594,
        durationSec: 0.11,
        gainPeak: 0.13,
        type: "sine",
      });
      scheduleTone({
        ctx,
        bus,
        startAt: now + 0.032,
        startHz: 880,
        endHz: 892,
        durationSec: 0.17,
        gainPeak: 0.14,
        type: "sine",
      });
    });
  } catch {
    // Ignore audio synthesis errors.
  }
}
