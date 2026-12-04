"use client";

const STORAGE_KEY = "siftly_sound_muted";
const CHANGE_EVENT = "siftly-sound-change";

let sharedCtx: AudioContext | null = null;
let cachedMuted: boolean | null = null;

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
  if (!next) {
    playToggleSound(true);
  }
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
  if (!sharedCtx) {
    sharedCtx = new Ctor();
  }
  if (sharedCtx.state === "suspended") {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

function playTone({
  startHz,
  endHz,
  durationSec,
  gainPeak,
  type = "sine",
  delaySec = 0,
}: {
  startHz: number;
  endHz: number;
  durationSec: number;
  gainPeak: number;
  type?: OscillatorType;
  delaySec?: number;
}) {
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime + delaySec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(startHz, now);
  osc.frequency.exponentialRampToValueAtTime(Math.max(40, endHz), now + durationSec);

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(gainPeak, now + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + durationSec + 0.01);
}

/** Crisp tactile click sound for buttons, links, tabs, and filter pills. */
export function playClickSound(): void {
  if (isSoundMuted()) return;
  try {
    playTone({
      startHz: 620,
      endHz: 260,
      durationSec: 0.028,
      gainPeak: 0.032,
      type: "triangle",
    });
  } catch {
    // Ignore audio synthesis errors on locked browsers.
  }
}

/** Soft two-note chime when toggling sound, palette, or switching modes. */
export function playToggleSound(active = true): void {
  if (isSoundMuted() && active === false) return;
  try {
    if (active) {
      playTone({ startHz: 480, endHz: 520, durationSec: 0.038, gainPeak: 0.028, type: "sine" });
      playTone({ startHz: 680, endHz: 740, durationSec: 0.05, gainPeak: 0.03, type: "sine", delaySec: 0.03 });
    } else {
      playTone({ startHz: 560, endHz: 390, durationSec: 0.045, gainPeak: 0.025, type: "sine" });
    }
  } catch {
    // Ignore audio synthesis errors.
  }
}

/** Gentle airy harmonic swell played on page route transitions. */
export function playTransitionSound(): void {
  if (isSoundMuted()) return;
  try {
    playTone({ startHz: 440, endHz: 460, durationSec: 0.075, gainPeak: 0.02, type: "sine" });
    playTone({
      startHz: 659.25,
      endHz: 680,
      durationSec: 0.095,
      gainPeak: 0.022,
      type: "sine",
      delaySec: 0.035,
    });
  } catch {
    // Ignore audio synthesis errors.
  }
}
