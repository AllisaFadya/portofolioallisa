import React, { useEffect, useState, useCallback, useMemo } from "react";
import { LanguageContext } from "./languageContext";

const STORAGE_KEY = "allisa_lang";

function normalizeLang(value) {
  return value === "id" || value === "in" ? "id" : "en";
}

/** Provides persistent EN / IN (`"en"` | `"id"`) language state to the portfolio. */
export default function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => {
    if (typeof window !== "undefined") {
      return normalizeLang(localStorage.getItem(STORAGE_KEY));
    }
    return "en";
  });

  const setLang = useCallback((next) => {
    setLangState((prev) => {
      const resolved = typeof next === "function" ? next(prev) : next;
      return normalizeLang(resolved);
    });
  }, []);

  const toggleLang = useCallback(() => {
    setLangState((prev) => (prev === "en" ? "id" : "en"));
  }, []);

  useEffect(() => {
    if (typeof window !== "undefined") {
      localStorage.setItem(STORAGE_KEY, lang);
    }
    if (typeof document !== "undefined") {
      document.documentElement.lang = lang === "id" ? "id" : "en";
    }
  }, [lang]);

  const value = useMemo(
    () => ({ lang, setLang, toggleLang }),
    [lang, setLang, toggleLang]
  );

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
}
