"use client";

import posthog from "posthog-js";

let initialized = false;
let cachedFlags: Record<string, boolean> = {};

export function initializeAnalytics(apiKey = "", host = ""): void {
  if (initialized) return;
  if (apiKey && host) {
    posthog.init(apiKey, { api_host: host, loaded: (ph) => (cachedFlags = ph.getFeatureFlags()) });
  }
  initialized = true;
}

export function identify(userId: string, properties?: Record<string, unknown>): void {
  if (!initialized) return;
  if (userId) {
    posthog.identify(userId, properties);
  }
}

export function track(event: string, properties?: Record<string, unknown>): void {
  if (!initialized) return;
  posthog.capture(event, properties);
}

export function setFeatureFlags(flags: Record<string, boolean>): void {
  cachedFlags = { ...cachedFlags, ...flags };
}

export function isFeatureEnabled(flag: string, fallback = false): boolean {
  return cachedFlags[flag] ?? fallback;
}
