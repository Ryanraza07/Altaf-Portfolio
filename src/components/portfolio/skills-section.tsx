"use client";

import { motion, useReducedMotion } from "framer-motion";

import { skillGroups } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

export function SkillsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell
      id="skills"
      eyebrow="Skills"
      title="A stack shaped around shipping useful products."
      description="The goal is to stay adaptable without being scattered: strong frontend foundations, reliable backend delivery, practical cloud deployment, and thoughtful AI integration."
    >
      <div className="grid gap-4 lg:grid-cols-2 xl:grid-cols-3">
        {skillGroups.map((group, index) => (
          <motion.article
            key={group.category}
            className="panel-soft rounded-[26px] p-5"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 18 }}
            whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: index * 0.07 }}
            whileHover={reduceMotion ? undefined : { y: -6 }}
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                  {group.category}
                </p>
                <p className="mt-3 text-lg font-medium text-[var(--foreground)]">
                  {group.description}
                </p>
              </div>
              <span
                className="rounded-full px-3 py-1 text-xs font-medium"
                style={{
                  color: group.accent,
                  backgroundColor: `${group.accent}1a`,
                  border: `1px solid ${group.accent}33`,
                }}
              >
                {group.level}%
              </span>
            </div>

            <div className="mt-5 h-2 rounded-full bg-white/8">
              <motion.div
                className="h-full rounded-full"
                initial={reduceMotion ? { width: `${group.level}%` } : { width: 0 }}
                whileInView={{ width: `${group.level}%` }}
                viewport={{ once: true, amount: 0.6 }}
                transition={{ duration: 0.7, delay: 0.15 + index * 0.06, ease: "easeOut" }}
                style={{
                  background: `linear-gradient(90deg, ${group.accent} 0%, rgba(255,255,255,0.95) 100%)`,
                }}
              />
            </div>

            <div className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span key={item} className="chip">
                  {item}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
