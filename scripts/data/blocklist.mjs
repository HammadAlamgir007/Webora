/**
 * Websites that are never published, whatever a data source says.
 * Intentionally empty so valid domains are not excluded by a static domain list.
 */
export const BLOCKED_DOMAINS = new Set([]);

/** Words in a name or description that block unsafe, scam, or discontinued listings without false-positiving legitimate words like "inspiration" or "anti-fraud". */
export const BLOCKED_TEXT =
  /\b(?:porn|erotic|camming|bdsm|escort)\b|\bporn|\badult[- ](?:oriented|film|movie|video|manga|companion|ai companion|store|site|website|content|entertainment|time)\b|\bsex\b|sex ?toy|online ?casino|gambling|sports betting|(?<!anti[- ]|against |prevent |stop |from .{0,40})\b(?:pirac|pirat)|\b(?:warez|cracked)\b|shadow library|mod ?apk|cannabis|firearm|(?<!anti[- ])\bfraud(?:ulent)?\b|\bscam\b|discontinued|defunct/i;

/** On these hosts a deeper address is someone's page, not their own website. */
export const SHARED_HOSTS = new Set([
  "amazon.com", "apple.com", "blogspot.com", "facebook.com", "github.com",
  "google.com", "instagram.com", "medium.com", "t.me", "twitter.com", "vk.com",
  "wordpress.com", "x.com", "youtube.com",
]);
