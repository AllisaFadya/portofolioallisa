import { createContext, useContext } from "react";

export const LanguageContext = createContext({
  lang: "en",
  setLang: () => {},
  toggleLang: () => {},
});

/** Returns current UI language (`"en"` or `"id"`) and updater helpers. */
export function useLanguage() {
  return useContext(LanguageContext);
}
