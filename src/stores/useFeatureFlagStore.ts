"use client";

import { create } from "zustand";
import { isFeatureEnabled, setFeatureFlags } from "../lib/analytics";

interface FeatureFlagState {
  flags: Record<string, boolean>;
  setFlags: (flags: Record<string, boolean>) => void;
  isEnabled: (flag: string, fallback?: boolean) => boolean;
}

export const useFeatureFlagStore = create<FeatureFlagState>((set, get) => ({
  flags: {},
  setFlags: (flags) => {
    setFeatureFlags(flags);
    set((state) => ({ flags: { ...state.flags, ...flags } }));
  },
  isEnabled: (flag, fallback = false) => {
    const storeValue = get().flags[flag];
    if (storeValue !== undefined) {
      return storeValue;
    }
    return isFeatureEnabled(flag, fallback);
  }
}));
