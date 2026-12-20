"use client";

import { LayoutGroup, motion } from "motion/react";
import { useState } from "react";

const navItems = [
  { label: "About", href: "/about" },
  { label: "Projects", href: "/projects" },
  { label: "Components", href: "/components" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact", href: "/contact" },
];

export function Navbar() {
  const [hovered, setHovered] = useState<string | null>(null);

  const sharedTransition = {
    type: "spring",
    stiffness: 380,
    damping: 30,
  } as const;

  return (
    <div className="flex items-center px-1 sm:px-3">
      <LayoutGroup>
        <ul className="flex flex-wrap justify-center sm:gap-4" onMouseLeave={() => setHovered(null)}>
          {navItems.map((item) => (
            <motion.li
              key={item.href}
              className="relative cursor-default px-1 py-0.5 font-heading text-xs text-muted-foreground transition-colors duration-300 hover:text-foreground min-[370px]:text-sm sm:px-2 sm:text-lg"
              onMouseEnter={() => setHovered(item.href)}
            >
              {item.href === hovered && (
                <motion.div
                  layoutId="navbar-hover"
                  transition={sharedTransition}
                  className="absolute inset-0 border border-dashed border-ring bg-muted"
                />
              )}
              <span className="relative z-10">{item.label}</span>
            </motion.li>
          ))}
        </ul>
      </LayoutGroup>
    </div>
  );
}
