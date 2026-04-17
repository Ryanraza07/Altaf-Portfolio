"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { motion } from "framer-motion";

import { navigation } from "@/data/portfolio";

const ThemeToggle = dynamic(
  () => import("../theme/theme-toggle").then((module) => module.ThemeToggle),
  { ssr: false },
);

type SiteNavbarProps = {
  activeSection: string;
};

export function SiteNavbar({ activeSection }: SiteNavbarProps) {
  return (
    <header className="fixed inset-x-0 top-0 z-40 px-4 pt-4 sm:px-6 lg:px-8">
      <div className="mx-auto flex max-w-[1680px] items-center gap-3 rounded-full border border-white/10 bg-[color-mix(in_srgb,var(--surface-strong)_85%,transparent)] px-3 py-2 shadow-[0_16px_50px_rgba(3,6,18,0.24)] backdrop-blur-2xl xl:px-4">
        <Link
          href="#hero"
          className="flex shrink-0 items-center rounded-full px-3 py-2 text-sm font-semibold tracking-[0.35em] text-[var(--foreground)]"
          aria-label="Back to top"
        >
          AR
        </Link>

        <nav
          aria-label="Primary navigation"
          className="no-scrollbar flex min-w-0 flex-1 items-center gap-1 overflow-x-auto"
        >
          {navigation.map((item) => {
            const isActive = activeSection === item.id;

            return (
              <Link
                key={item.id}
                href={`#${item.id}`}
                className="relative flex shrink-0 rounded-full px-3 py-2 text-sm text-[var(--muted)] transition-colors duration-300 hover:text-[var(--foreground)]"
              >
                {isActive ? (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white/10"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                  />
                ) : null}
                <span className="relative z-10">{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <ThemeToggle />
      </div>
    </header>
  );
}
