"use client";

import { Moon, Sun } from "lucide-react";

export function ThemeSwitcher() {
  function toggleTheme() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // The current page still switches when browser storage is unavailable.
    }
  }

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="fixed top-4 right-4 z-50 grid size-11 cursor-pointer place-items-center rounded-full border bg-card text-card-foreground shadow-sm transition-colors hover:bg-accent focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-foreground sm:top-6 sm:right-6"
    >
      <Moon
        aria-hidden="true"
        className="col-start-1 row-start-1 size-5 motion-safe:transition-transform dark:scale-0 dark:-rotate-90"
      />
      <Sun
        aria-hidden="true"
        className="col-start-1 row-start-1 size-5 scale-0 rotate-90 motion-safe:transition-transform dark:scale-100 dark:rotate-0"
      />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:block">Switch to light mode</span>
    </button>
  );
}
