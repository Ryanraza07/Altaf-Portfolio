import { BrainCircuit, Cloud, Sparkles } from "lucide-react";

import { achievements } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

const achievementIcons = [BrainCircuit, Sparkles, Cloud];

export function AchievementsSection() {
  return (
    <SectionShell
      id="achievements"
      eyebrow="Achievements"
      title="Signals that back up the work."
      description="The headline metric is problem solving, but the bigger point is consistency: learning, iterating, and turning curiosity into practical engineering skills."
    >
      <div className="grid gap-5 lg:grid-cols-[1fr_0.95fr]">
        <div className="rounded-[30px] border border-white/10 bg-[linear-gradient(145deg,rgba(120,249,209,0.14),rgba(138,180,255,0.08),rgba(182,156,255,0.08))] p-7 shadow-[0_20px_70px_rgba(6,11,28,0.25)]">
          <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
            Problem solving
          </p>
          <div className="mt-6 flex flex-wrap items-end gap-4">
            <span className="text-6xl font-semibold tracking-tight text-[var(--foreground)] sm:text-7xl">
              {achievements.primaryValue}
            </span>
            <span className="pb-2 text-lg text-[var(--muted)]">
              {achievements.primaryLabel}
            </span>
          </div>
          <p className="mt-5 max-w-2xl text-sm leading-8 text-[var(--muted)] sm:text-base">
            {achievements.summary}
          </p>
        </div>

        <div className="grid gap-4">
          {achievements.supporting.map((item, index) => {
            const Icon = achievementIcons[index];

            return (
              <article key={item.title} className="panel-soft rounded-[24px] p-5">
                <div className="flex items-start gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-2xl border border-white/10 bg-white/5">
                    <Icon className="h-4 w-4 text-[#8ab4ff]" />
                  </div>
                  <div>
                    <h3 className="text-lg font-medium text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </SectionShell>
  );
}
