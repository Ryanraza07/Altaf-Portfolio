import { Bot, BrainCircuit, Layers3, RadioTower } from "lucide-react";

import { aboutHighlights } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

const aboutIcons = {
  mern: Layers3,
  realtime: RadioTower,
  ai: Bot,
} as const;

export function AboutSection() {
  return (
    <SectionShell
      id="about"
      eyebrow="About"
      title="Developer-first engineering with product awareness."
      description="I’m a full stack developer who enjoys building interfaces that feel fast, backends that stay understandable, and features that solve real problems without unnecessary complexity."
    >
      <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
        <div className="space-y-5">
          <p className="text-base leading-8 text-[var(--muted)] sm:text-lg">
            My current focus sits at the intersection of MERN applications, realtime systems, and AI-powered workflows. I like products that are useful in the real world, visually refined, and solid enough to ship.
          </p>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="panel-soft rounded-[24px] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                Core Strength
              </p>
              <p className="mt-3 text-lg font-medium text-[var(--foreground)]">
                Full stack MERN delivery
              </p>
            </div>
            <div className="panel-soft rounded-[24px] p-5">
              <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                Problem Solving
              </p>
              <p className="mt-3 text-lg font-medium text-[var(--foreground)]">
                200+ DSA questions solved
              </p>
            </div>
          </div>

          <div className="rounded-[28px] border border-white/10 bg-[linear-gradient(145deg,rgba(120,249,209,0.12),rgba(138,180,255,0.06))] p-6">
            <div className="flex items-start gap-3">
              <BrainCircuit className="mt-1 h-5 w-5 text-[#78f9d1]" />
              <div>
                <p className="text-base font-medium text-[var(--foreground)]">
                  Practical builder mindset
                </p>
                <p className="mt-2 text-sm leading-7 text-[var(--muted)]">
                  Comfortable moving from UI implementation to APIs, realtime layers, deployment, and AI integrations without losing sight of user experience.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative pl-0 sm:pl-4">
          <div className="absolute left-[11px] top-3 hidden h-[calc(100%-24px)] w-px bg-[linear-gradient(180deg,rgba(120,249,209,0.45),rgba(138,180,255,0.12),transparent)] sm:block" />
          <div className="space-y-4">
            {aboutHighlights.map((item) => {
              const Icon = aboutIcons[item.key as keyof typeof aboutIcons];

              return (
                <article
                  key={item.title}
                  className="panel-soft relative rounded-[26px] p-5 sm:pl-16"
                >
                  <div className="mb-4 flex items-center gap-3 sm:absolute sm:left-4 sm:top-5">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/5">
                      <Icon className="h-4 w-4 text-[#8ab4ff]" />
                    </div>
                    <span className="font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--muted)] sm:hidden">
                      Focus area
                    </span>
                  </div>

                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">
                      {item.meta}
                    </p>
                    <h3 className="mt-3 text-xl font-medium text-[var(--foreground)]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                      {item.description}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
