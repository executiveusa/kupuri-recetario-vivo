"use client";

import React, {
  createContext,
  useContext,
  useState,
  useEffect,
  useCallback,
  Suspense,
} from "react";
import { useSearchParams } from "next/navigation";

export type AppLang = "es" | "en";

interface LanguageContextValue {
  lang: AppLang;
  setLang: (next: AppLang) => void;
  toggleLang: () => void;
  isEn: boolean;
}

const STORAGE_KEY = "rv-lang";

const LanguageContext = createContext<LanguageContextValue>({
  lang: "es",
  setLang: () => {},
  toggleLang: () => {},
  isEn: false,
});

function LangQuerySync({ onSync }: { onSync: (lang: AppLang) => void }) {
  const searchParams = useSearchParams();
  const queryLang = searchParams.get("lang");

  useEffect(() => {
    if (queryLang === "es" || queryLang === "en") {
      onSync(queryLang);
    }
  }, [queryLang, onSync]);

  return null;
}

export function LanguageProvider({ children }: { children: React.ReactNode }) {
  const [lang, setLangState] = useState<AppLang>("es");

  const applyLang = useCallback((next: AppLang) => {
    setLangState(next);
    if (typeof window !== "undefined") {
      try {
        window.localStorage.setItem(STORAGE_KEY, next);
      } catch {
        // ignore storage quota / privacy mode errors
      }
      document.documentElement.lang = next === "en" ? "en" : "es-MX";
    }
  }, []);

  // Hydrate initial preference: ?lang= > localStorage > 'es'
  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const urlLang = params.get("lang");
    if (urlLang === "es" || urlLang === "en") {
      applyLang(urlLang);
      return;
    }
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "es" || saved === "en") {
        applyLang(saved);
        return;
      }
    } catch {
      // ignore
    }
    document.documentElement.lang = "es-MX";
  }, [applyLang]);

  const toggleLang = useCallback(() => {
    applyLang(lang === "es" ? "en" : "es");
  }, [lang, applyLang]);

  return (
    <LanguageContext.Provider
      value={{
        lang,
        setLang: applyLang,
        toggleLang,
        isEn: lang === "en",
      }}
    >
      <Suspense fallback={null}>
        <LangQuerySync onSync={applyLang} />
      </Suspense>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  return useContext(LanguageContext);
}
