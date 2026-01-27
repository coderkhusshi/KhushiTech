// src/contexts/SettingsContext.jsx
import React, { createContext, useContext, useEffect, useState } from "react";

const SettingsContext = createContext();

const DEFAULT_STATE = {
  theme: "dark",
  lang: "en",
  currency: "USD",
  bookOptions: {},
};

export function SettingsProvider({ children }) {
  const [state, setState] = useState(() => {
    try {
      const saved = JSON.parse(localStorage.getItem("kk_settings_v2"));
      if (saved && typeof saved === "object") {
        return { ...DEFAULT_STATE, ...saved };
      }
    } catch {}
    return DEFAULT_STATE;
  });

  // Apply theme to body
  useEffect(() => {
    if (state.theme === "light") {
      document.body.classList.add("light");
    } else {
      document.body.classList.remove("light");
    }
  }, [state.theme]);

  // Persist settings
  useEffect(() => {
    try {
      localStorage.setItem("kk_settings_v2", JSON.stringify(state));
    } catch {}
  }, [state]);

  const setTheme = (theme) => setState((s) => ({ ...s, theme }));
  const setLang = (lang) => setState((s) => ({ ...s, lang }));
  const setCurrency = (currency) =>
    setState((s) => ({ ...s, currency }));
  const setBookOptions = (bookOptions) =>
    setState((s) => ({ ...s, bookOptions }));

  return (
    <SettingsContext.Provider
      value={{
        state,
        setTheme,
        setLang,
        setCurrency,
        setBookOptions,
      }}
    >
      {children}
    </SettingsContext.Provider>
  );
}

export function useSettings() {
  return useContext(SettingsContext);
}
