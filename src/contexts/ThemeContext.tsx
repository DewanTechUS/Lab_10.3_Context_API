import React, { createContext, useContext, useEffect, useState } from "react";
import type { Theme } from "../types";
import { loadFromStorage, saveToStorage } from "../utils/storage";

const THEME_KEY = "lab3-context-todo-theme";

type ThemeContextValue = {
  theme: Theme;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextValue | undefined>(undefined);

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme] = useState<Theme>(() =>
    loadFromStorage<Theme>(THEME_KEY, "light")
  );

  useEffect(() => {
    saveToStorage(THEME_KEY, theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((t) => (t === "light" ? "dark" : "light"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const themecontext = useContext(ThemeContext);
  if (!themecontext) throw new Error("useTheme use it inside ThemeProvider");
  return themecontext;
}
