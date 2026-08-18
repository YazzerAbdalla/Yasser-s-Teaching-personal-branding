/**
 * @fileoverview SiteContext — React Context for global site state.
 * Provides `lang` (EN/AR), `theme` (light/dark), and a `t()` translation helper
 * to every component in the tree without prop-drilling.
 */

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { I18N, type Lang } from "../data/i18n";

/** Theme options */
export type Theme = "light" | "dark";

/** Value exposed through SiteContext */
export interface SiteContextValue {
  /** Current language code */
  lang: Lang;
  /** Toggle between EN and AR */
  toggleLang: () => void;
  /** Current theme */
  theme: Theme;
  /** Toggle between light and dark theme */
  toggleTheme: () => void;
  /**
   * Translation helper — returns the string for the current language.
   * Falls back to the key itself when missing.
   */
  t: (key: string) => string;
}

/** The context object */
const SiteContext = createContext<SiteContextValue | null>(null);

/** Props for SiteProvider */
interface SiteProviderProps {
  children: ReactNode;
}

/**
 * SiteProvider — wrap the app with this to expose theme and lang state.
 * Reads persisted preferences from localStorage on mount.
 */
export function SiteProvider({ children }: SiteProviderProps) {
  // ── lang ──────────────────────────────────────────────────────────
  const [lang, setLang] = useState<Lang>(() => {
    try {
      return (localStorage.getItem("ya-lang") as Lang) || "ar";
    } catch {
      return "ar";
    }
  });

  // ── theme ─────────────────────────────────────────────────────────
  const [theme, setTheme] = useState<Theme>(() => {
    try {
      const saved = localStorage.getItem("ya-theme") as Theme | null;
      if (saved) return saved;
    } catch {
      /* noop */
    }
    const prefDark =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-color-scheme: dark)").matches;
    return prefDark ? "dark" : "light";
  });

  // Apply theme to <html> data-theme attribute whenever it changes
  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("ya-theme", theme);
    } catch {
      /* noop */
    }
  }, [theme]);

  // Apply lang + dir to <html> whenever lang changes
  useEffect(() => {
    document.documentElement.setAttribute("lang", lang);
    document.documentElement.setAttribute("dir", lang === "ar" ? "rtl" : "ltr");
    try {
      localStorage.setItem("ya-lang", lang);
    } catch {
      /* noop */
    }
  }, [lang]);

  /** Toggle language between EN and AR */
  const toggleLang = useCallback(() => {
    setLang((prev) => (prev === "en" ? "ar" : "en"));
  }, []);

  /** Toggle theme between light and dark */
  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  /**
   * Translate a key for the current language.
   * @param key - i18n dictionary key
   * @returns translated string or the key itself as fallback
   */
  const t = useCallback(
    (key: string): string => {
      const entry = I18N[key];
      if (!entry) return key;
      return entry[lang] ?? entry.en ?? key;
    },
    [lang]
  );

  return (
    <SiteContext.Provider value={{ lang, toggleLang, theme, toggleTheme, t }}>
      {children}
    </SiteContext.Provider>
  );
}

/**
 * useSite — hook to consume SiteContext.
 * Throws if used outside of SiteProvider.
 */
export function useSite(): SiteContextValue {
  const ctx = useContext(SiteContext);
  if (!ctx) {
    throw new Error("useSite must be used within a <SiteProvider>");
  }
  return ctx;
}
