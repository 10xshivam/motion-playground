"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";

const links = ["Work", "Studio", "Journal", "About"];

const spring = {
  type: "spring",
  stiffness: 420,
  damping: 34,
} as const;

function BrandMark() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className="size-[22px]"
    >
      <path
        fill="currentColor"
        fillRule="evenodd"
        d="M12 1.6 21.2 6.9v10.2L12 22.4 2.8 17.1V6.9L12 1.6Zm0 3.15L6.15 8.15v7.7L12 19.25l5.85-3.4v-7.7L12 4.75Z"
        clipRule="evenodd"
      />
    </svg>
  );
}

export function GlassNavbar() {
  const [hovered, setHovered] = useState<string | null>(null);

  return (
    <nav className="flex flex-wrap items-center justify-between gap-1 rounded-3xl border border-input bg-card/60 p-1.5 text-foreground shadow-sm inset-shadow-sm inset-shadow-foreground/10 backdrop-blur-md max-sm:max-w-sm sm:flex-nowrap sm:rounded-full">
      <div className="flex items-center gap-1 pr-3 pl-2">
        <BrandMark />
        <span className="text-[15px] font-medium tracking-tight">Northline</span>
      </div>

      <span className="h-4 w-px hidden bg-foreground/15 sm:block" />

      <LayoutGroup>
        <ul
          className="flex items-center justify-around px-1 max-sm:order-last max-sm:w-full"
          onMouseLeave={() => setHovered(null)}
        >
          {links.map((label) => (
            <li key={label} onMouseEnter={() => setHovered(label)}>
              <button
                type="button"
                className="relative cursor-pointer rounded-full px-2 py-1 text-sm text-foreground sm:px-3"
              >
                {hovered === label && (
                  <motion.span
                    layoutId="nav-hover"
                    transition={spring}
                    className="absolute inset-0 rounded-full bg-foreground/10"
                  />
                )}
                <span className="relative tracking-tight">{label}</span>
              </button>
            </li>
          ))}
        </ul>
      </LayoutGroup>

      <button
        type="button"
        className="ml-6 cursor-pointer rounded-full bg-primary px-3 py-1.5 text-xs font-medium text-primary-foreground tracking-tight"
      >
        Get Started
      </button>
    </nav>
  );
}
