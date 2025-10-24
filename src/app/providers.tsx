"use client";

import { ReactNode, useEffect } from "react";
import { initializeAnalytics, identify } from "../lib/analytics";
import type { Session } from "../lib/auth";
import { useFeatureFlagStore } from "../stores/useFeatureFlagStore";
import { useSessionStore } from "../stores/useSessionStore";
import { useLocaleStore } from "../stores/useLocaleStore";

interface ProvidersProps {
  children: ReactNode;
  session: Session;
  signalScore: number;
}

export function Providers({ children, session, signalScore }: ProvidersProps) {
  const setSession = useSessionStore((state) => state.setSession);
  const setFlags = useFeatureFlagStore((state) => state.setFlags);
  const setLocale = useLocaleStore((state) => state.setLocale);

  useEffect(() => {
    initializeAnalytics();
    setSession(session);
    identify(session.userId, { role: session.role });
    setFlags({
      heatmap: signalScore > 25,
      certificate: session.featureFlags.certificate,
      sponsorship: session.featureFlags.sponsorship
    });
    setLocale("en");
  }, [session, setFlags, setLocale, setSession, signalScore]);

  return <>{children}</>;
}
