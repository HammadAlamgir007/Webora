"use client";

import { useSyncExternalStore } from "react";

const SAVED_KEY = "siftly_saved_slugs";
const RECENT_KEY = "siftly_recent_slugs";
const CHANGE_EVENT = "siftly-engagement-change";
const MAX_RECENT = 8;
const EMPTY: string[] = [];

let cachedSaved: string[] | null = null;
let cachedRecent: string[] | null = null;

function readList(key: string): string[] {
  if (typeof window === "undefined") return EMPTY;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return EMPTY;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((x) => typeof x === "string") : EMPTY;
  } catch {
    return EMPTY;
  }
}

function writeList(key: string, items: string[]): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(items));
  } catch {
    // Ignore storage quota or private-mode errors.
  }
  if (key === SAVED_KEY) cachedSaved = items;
  if (key === RECENT_KEY) cachedRecent = items;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT));
}

export function getSavedSlugs(): string[] {
  if (typeof window === "undefined") return EMPTY;
  if (!cachedSaved) cachedSaved = readList(SAVED_KEY);
  return cachedSaved;
}

export function getRecentSlugs(): string[] {
  if (typeof window === "undefined") return EMPTY;
  if (!cachedRecent) cachedRecent = readList(RECENT_KEY);
  return cachedRecent;
}

export function toggleSavedSlug(slug: string): boolean {
  const current = getSavedSlugs();
  const exists = current.includes(slug);
  const next = exists ? current.filter((s) => s !== slug) : [slug, ...current];
  writeList(SAVED_KEY, next);
  return !exists;
}

export function recordRecentSlug(slug: string): void {
  if (!slug || typeof window === "undefined") return;
  const current = getRecentSlugs();
  if (current[0] === slug) return;
  const next = [slug, ...current.filter((s) => s !== slug)].slice(0, MAX_RECENT);
  writeList(RECENT_KEY, next);
}

export function subscribeEngagement(onStoreChange: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => {
    cachedSaved = null;
    cachedRecent = null;
    onStoreChange();
  };
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function useSavedSlugs(): string[] {
  return useSyncExternalStore(subscribeEngagement, getSavedSlugs, () => EMPTY);
}

export function useRecentSlugs(): string[] {
  return useSyncExternalStore(subscribeEngagement, getRecentSlugs, () => EMPTY);
}
