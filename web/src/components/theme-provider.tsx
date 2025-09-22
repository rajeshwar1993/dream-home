"use client";

import * as React from "react";
import { ThemeProviderContext, type ThemeProviderProps } from "@/hooks/use-theme";

export function ThemeProvider({
  children,
  defaultTheme = "system",
  storageKey = "dream-home-theme",
  ...props
}: ThemeProviderProps) {
  const [theme, setThemeState] = React.useState<"dark" | "light" | "system">(defaultTheme);

  React.useEffect(() => {
    try {
      const storedTheme = localStorage.getItem(storageKey) as "dark" | "light" | "system";
      if (storedTheme) {
        setThemeState(storedTheme);
      }
    } catch {
      // localStorage is not available
      console.warn("localStorage is not available");
    }
  }, [storageKey]);

  React.useEffect(() => {
    const root = window.document.documentElement;

    root.classList.remove("light", "dark");

    if (theme === "system") {
      const systemTheme = window.matchMedia("(prefers-color-scheme: dark)").matches
        ? "dark"
        : "light";

      root.classList.add(systemTheme);
      return;
    }

    root.classList.add(theme);
  }, [theme]);

  const value = React.useMemo(
    () => ({
      theme,
      setTheme: (theme: "dark" | "light" | "system") => {
        try {
          localStorage.setItem(storageKey, theme);
        } catch {
          console.warn("Failed to save theme to localStorage");
        }
        setThemeState(theme);
      },
    }),
    [theme, storageKey]
  );

  return (
    <ThemeProviderContext.Provider {...props} value={value}>
      {children}
    </ThemeProviderContext.Provider>
  );
}
