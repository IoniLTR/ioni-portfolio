"use client";

import { createContext, type ReactNode, useCallback, useContext, useEffect, useMemo, useState } from "react";

export type Locale = "fr" | "en";

type LanguageContextValue = {
  locale: Locale;
  isEn: boolean;
  setLocale: (nextLocale: Locale) => void;
  toggleLocale: () => void;
};

const STORAGE_KEY = "ioni-portfolio-locale";
const LanguageContext = createContext<LanguageContextValue | null>(null);

const getInitialLocale = (fallbackLocale: Locale): Locale => {
  if (typeof window === "undefined") return fallbackLocale;

  const storedLocale = window.localStorage.getItem(STORAGE_KEY);
  if (storedLocale === "fr" || storedLocale === "en") {
    return storedLocale;
  }

  return window.navigator.language.toLowerCase().startsWith("en") ? "en" : "fr";
};

type LanguageProviderProps = {
  children: ReactNode;
  initialLocale?: Locale;
};

export function LanguageProvider({ children, initialLocale = "fr" }: LanguageProviderProps) {
  const [locale, setLocaleState] = useState<Locale>(initialLocale);

  const setLocale = useCallback((nextLocale: Locale) => {
    setLocaleState((currentLocale) => (currentLocale === nextLocale ? currentLocale : nextLocale));
  }, []);

  useEffect(() => {
    const nextLocale = getInitialLocale(initialLocale);

    const frameId = window.requestAnimationFrame(() => {
      setLocaleState((currentLocale) => (currentLocale === nextLocale ? currentLocale : nextLocale));
    });

    return () => {
      window.cancelAnimationFrame(frameId);
    };
  }, [initialLocale]);

  useEffect(() => {
    document.documentElement.lang = locale;
    window.localStorage.setItem(STORAGE_KEY, locale);
  }, [locale]);

  const toggleLocale = useCallback(() => {
    setLocaleState((currentLocale) => (currentLocale === "fr" ? "en" : "fr"));
  }, []);

  const value = useMemo<LanguageContextValue>(
    () => ({
      locale,
      isEn: locale === "en",
      setLocale,
      toggleLocale,
    }),
    [locale, setLocale, toggleLocale],
  );

  return <LanguageContext.Provider value={value}>{children}</LanguageContext.Provider>;
}

export const useLanguage = (): LanguageContextValue => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error("useLanguage must be used within LanguageProvider");
  }
  return context;
};
