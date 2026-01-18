import { createContext, useContext } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";

const SiteContext = createContext();

export function SiteProvider({ children }) {
  const [isDark, setIsDark] = useLocalStorage("darkMode", false);
  const [language, setLanguage] = useLocalStorage("language", "en");

  return (
    <SiteContext.Provider
      value={{ isDark, setIsDark, language, setLanguage }}
    >
      {children}
    </SiteContext.Provider>
  );
}

export function useSite() {
  return useContext(SiteContext);
}