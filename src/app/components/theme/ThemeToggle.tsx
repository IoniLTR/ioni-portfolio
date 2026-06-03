"use client";

import { useEffect } from "react";
import { useLanguage } from "@/app/components/i18n/LanguageProvider";

type Theme = "dark" | "light";

const STORAGE_KEY = "ioni-portfolio-theme";

const resolveStoredTheme = (value: string | null): Theme | null => {
  if (value === "dark" || value === "light") {
    return value;
  }
  return null;
};

const applyTheme = (theme: Theme) => {
  const root = document.documentElement;
  root.dataset.theme = theme;
  root.style.colorScheme = theme;
};

export default function ThemeToggle() {
  const { isEn } = useLanguage();
  const label = isEn ? "Toggle light mode" : "Basculer le mode clair";

  useEffect(() => {
    const storedTheme = resolveStoredTheme(window.localStorage.getItem(STORAGE_KEY));
    applyTheme(storedTheme ?? "dark");
  }, []);

  const toggleTheme = () => {
    const currentTheme = document.documentElement.dataset.theme === "light" ? "light" : "dark";
    const nextTheme: Theme = currentTheme === "light" ? "dark" : "light";

    applyTheme(nextTheme);
    window.localStorage.setItem(STORAGE_KEY, nextTheme);
  };

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="theme-toggle"
      aria-label={label}
      title={label}
    >
      <span className="theme-toggle__icon" aria-hidden="true">
        <svg viewBox="0 0 24 24" className="theme-toggle__sun">
          <circle cx="12" cy="12" r="4.5" />
          <path d="M12 2.5V5.3M12 18.7V21.5M21.5 12H18.7M5.3 12H2.5M18.7 5.3L16.8 7.2M7.2 16.8L5.3 18.7M18.7 18.7L16.8 16.8M7.2 7.2L5.3 5.3" />
        </svg>
        <svg viewBox="0 0 24 24" className="theme-toggle__moon">
          <path d="M20.4 14.6a8.5 8.5 0 1 1-11-11 7.1 7.1 0 0 0 11 11Z" />
        </svg>
      </span>
    </button>
  );
}
