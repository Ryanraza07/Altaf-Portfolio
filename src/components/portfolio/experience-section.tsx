"use client";

import { motion, useReducedMotion } from "framer-motion";

import { experiences } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

export function ExperienceSection() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell
      id="experience"
      eyebrow="Experience"
      title="Learning through internships, products, and hands-on building."
      description="I’m early in my career, so I focus on evidence of growth: internships, shipped projects, and the ability to connect engineering decisions with product outcomes."
    >
      <div className="relative">
        <div className="absolute left-3 top-3 hidden h-[calc(100%-24px)] w-px bg-[linear-gradient(180deg,rgba(138,180,255,0.52),rgba(255,255,255,0.1),transparent)] sm:block" />
        <div className="space-y-5">
          {experiences.map((item, index) => (
            <motion.article
              key={`${item.company}-${item.role}`}
              className="relative sm:pl-12"
              initial={reduceMotion ? { opacity: 1 } : { opacity: 0, x: -16 }}
              whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: index * 0.08 }}
            >
              <div className="absolute left-0 top-5 hidden h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-[linear-gradient(135deg,rgba(120,249,209,0.18),rgba(138,180,255,0.18))] text-xs text-[var(--foreground)] sm:flex">
                {index + 1}
              </div>

              <div className="panel-soft rounded-[26px] p-5 sm:p-6">
                <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                      {item.company}
                    </p>
                    <h3 className="mt-3 text-xl font-medium text-[var(--foreground)]">
                      {item.role}
                    </h3>
                  </div>

                  <div className="flex flex-wrap gap-2 text-xs text-[var(--muted)]">
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                      {item.period}
                    </span>
                    <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1">
                      {item.location}
                    </span>
                  </div>
                </div>

                <ul className="mt-5 space-y-3">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]"
                    >
                      <span className="mt-[11px] h-1.5 w-1.5 shrink-0 rounded-full bg-[#78f9d1]" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </SectionShell>
  );
}
