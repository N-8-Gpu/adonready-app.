"use client";

import { create } from "zustand";
import en from "../i18n/en.json";
import fr from "../i18n/fr.json";

export type Locale = "en" | "fr";
export type Messages = typeof en;

const translations: Record<Locale, Messages> = {
  en,
  fr
};

interface LocaleState {
  locale: Locale;
  messages: Messages;
  setLocale: (locale: Locale) => void;
  t: <T extends keyof Messages, K extends keyof Messages[T]>(
    namespace: T,
    key: K
  ) => Messages[T][K];
}

export const useLocaleStore = create<LocaleState>((set, get) => ({
  locale: "en",
  messages: translations.en,
  setLocale: (locale) => {
    set({ locale, messages: translations[locale] });
  },
  t: (namespace, key) => {
    const messages = get().messages;
    return messages[namespace][key];
  }
}));
