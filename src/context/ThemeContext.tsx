"use client";

import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";

/**
 * ThemeContext provides dark/light mode toggling across the entire application.
 * Persists preference in localStorage and applies the 'dark' class to <html>.
 */
type Theme = "dark" | "light";

interface ThemeContextType {
  theme: Theme;
  toggleTheme: () => void;
  isDark: boolean;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  // Initialize theme from localStorage on mount
  useEffect(() => {
    const stored = localStorage.getItem("pyraflow-theme") as Theme | null;
    if (stored === "dark" || stored === "light") {
      setTheme(stored);
    }
    setMounted(true);
  }, []);

  // Apply the dark class to <html> whenever theme changes with smooth transition
  useEffect(() => {
    if (!mounted) return;
    const root = document.documentElement;
    // Enable smooth transition for theme switch
    root.style.transition = "background-color 0.7s ease, color 0.7s ease";
    document.body.style.transition = "background-color 0.7s ease, color 0.7s ease";
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("pyraflow-theme", theme);
  }, [theme, mounted]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === "dark" ? "light" : "dark"));
  };

  return (
    <ThemeContext.Provider value={{ theme, toggleTheme, isDark: theme === "dark" }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) throw new Error("useTheme must be used within a ThemeProvider");
  return context;
}
