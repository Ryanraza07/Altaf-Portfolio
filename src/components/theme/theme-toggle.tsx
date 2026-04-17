"use client";

import { MoonStar, SunMedium } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

const STORAGE_KEY = "altaf-portfolio-theme";

type Theme = "dark" | "light";

function applyTheme(nextTheme: Theme) {
  document.documentElement.dataset.theme = nextTheme;
  window.localStorage.setItem(STORAGE_KEY, nextTheme);
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<Theme>(() =>
    typeof document !== "undefined" &&
    document.documentElement.dataset.theme === "light"
      ? "light"
      : "dark",
  );

  const toggleTheme = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    applyTheme(nextTheme);
  };

  return (
    <button
      type="button"
      aria-label={theme === "dark" ? "Switch to light mode" : "Switch to dark mode"}
      aria-pressed={theme === "light"}
      className="panel-soft flex h-11 w-11 items-center justify-center rounded-full border border-white/10 text-[var(--foreground)] transition-transform duration-300 hover:-translate-y-0.5"
      onClick={toggleTheme}
    >
      <motion.span
        key={theme}
        initial={{ opacity: 0, rotate: -12, scale: 0.85 }}
        animate={{ opacity: 1, rotate: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        {theme === "dark" ? (
          <SunMedium className="h-4 w-4" />
        ) : (
          <MoonStar className="h-4 w-4" />
        )}
      </motion.span>
    </button>
  );
}
