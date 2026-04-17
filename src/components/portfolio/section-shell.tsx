import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

import { Reveal } from "./reveal";

type SectionShellProps = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  children: ReactNode;
  className?: string;
  contentClassName?: string;
};

export function SectionShell({
  id,
  eyebrow,
  title,
  description,
  children,
  className,
  contentClassName,
}: SectionShellProps) {
  return (
    <section id={id} className={cn("scroll-mt-28 snap-start", className)}>
      <Reveal>
        <div className="panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10">
          <div className="pointer-events-none absolute inset-x-12 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(255,255,255,0.2),transparent)]" />
          <div className="max-w-2xl">
            <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
              {eyebrow}
            </p>
            <h2 className="mt-4 text-3xl font-semibold tracking-tight text-[var(--foreground)] sm:text-4xl">
              {title}
            </h2>
            <p className="mt-4 text-sm leading-7 text-[var(--muted)] sm:text-base">
              {description}
            </p>
          </div>
          <div className={cn("mt-10", contentClassName)}>{children}</div>
        </div>
      </Reveal>
    </section>
  );
}
