"use client";

import { create } from "zustand";
import type { Session } from "../lib/auth";

interface SessionState {
  session: Session | null;
  setSession: (session: Session) => void;
}

export const useSessionStore = create<SessionState>((set) => ({
  session: null,
  setSession: (session) => set({ session })
}));
