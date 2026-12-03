"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";
import { dict, type Dict, type Lang } from "./dict";

interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue>({
  lang: "en",
  setLang: () => {},
  t: dict.en,
});

/**
 * Holds the UI language (default EN). The choice is persisted in
 * localStorage and can be forced with a ?lang=en|vi URL parameter
 * (handy for sharing a link in a specific language). Switching is
 * instant - no page reload.
 */
export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("en");

  useEffect(() => {
    const param = new URLSearchParams(window.location.search).get("lang");
    if (param === "vi" || param === "en") {
      setLangState(param);
      try {
        window.localStorage.setItem("lang", param);
      } catch {}
      return;
    }
    try {
      if (window.localStorage.getItem("lang") === "vi") setLangState("vi");
    } catch {}
  }, []);

  const setLang = (next: Lang) => {
    setLangState(next);
    try {
      window.localStorage.setItem("lang", next);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t: dict[lang] }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage(): LanguageContextValue {
  return useContext(LanguageContext);
}
