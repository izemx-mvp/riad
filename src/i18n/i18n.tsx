import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

export type Lang = "fr" | "en";
export type L = { fr: string; en: string };

const STORAGE_KEY = "riad-lang";

type I18nValue = {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: (text: L) => string;
};

const I18nContext = createContext<I18nValue>({
  lang: "fr",
  setLang: () => {},
  t: (text) => text.fr,
});

export function I18nProvider({ children }: { children: ReactNode }) {
  // SSR renders French; the saved choice is applied right after hydration.
  const [lang, setLangState] = useState<Lang>("fr");

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "fr" || saved === "en") setLangState(saved);
    } catch {
      /* storage unavailable */
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const setLang = useCallback((next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage unavailable */
    }
  }, []);

  const value = useMemo<I18nValue>(
    () => ({ lang, setLang, t: (text: L) => text[lang] }),
    [lang, setLang],
  );

  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>;
}

export function useI18n() {
  return useContext(I18nContext);
}
