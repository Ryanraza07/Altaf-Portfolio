"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, Code2, MapPin, Rocket, ServerCog } from "lucide-react";
import { motion } from "framer-motion";

import { heroContent, heroMetrics } from "@/data/portfolio";

import { Reveal } from "./reveal";
import { RotatingText } from "./rotating-text";

export function HeroSection() {
  return (
    <section id="hero" className="scroll-mt-28 snap-start">
      <div className="panel relative overflow-hidden px-6 py-8 sm:px-8 sm:py-10 lg:px-10 lg:py-14 xl:min-h-[calc(100svh-8.5rem)] xl:px-12 xl:py-16 2xl:px-14 2xl:py-18">
        <div className="pointer-events-none absolute inset-x-0 top-0 h-56 bg-[radial-gradient(circle_at_top,rgba(120,249,209,0.18),transparent_65%)]" />
        <div className="pointer-events-none absolute -right-16 bottom-0 h-56 w-56 rounded-full bg-[radial-gradient(circle,rgba(138,180,255,0.16),transparent_72%)] blur-2xl" />

        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-center xl:min-h-[inherit] xl:gap-14 2xl:grid-cols-[1.22fr_0.78fr]">
          <Reveal className="relative z-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-2 text-xs text-[var(--muted)] backdrop-blur-xl">
              <span className="h-2 w-2 rounded-full bg-[#78f9d1]" />
              {heroContent.availability}
            </div>

            <div className="mt-8 space-y-6">
              <div className="space-y-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.4em] text-[var(--muted)]">
                  {heroContent.title}
                </p>
                <h1 className="max-w-5xl text-4xl font-semibold leading-tight tracking-tight text-[var(--foreground)] sm:text-5xl lg:text-6xl xl:text-[4.6rem] 2xl:text-[5.15rem]">
                  {heroContent.name} builds{" "}
                  <span className="gradient-text">scalable web apps</span> and{" "}
                  <RotatingText items={heroContent.spotlightPhrases} />
                </h1>
                <p className="max-w-3xl text-base leading-8 text-[var(--muted)] sm:text-lg xl:text-[1.15rem]">
                  {heroContent.intro}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <Link href="#projects" className="button-primary">
                  View Projects
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link href="#contact" className="button-secondary">
                  Contact Me
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-3 text-sm text-[var(--muted)]">
                <div className="inline-flex items-center gap-2">
                  <MapPin className="h-4 w-4 text-[#78f9d1]" />
                  {heroContent.location}
                </div>
                <div className="inline-flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-[#8ab4ff]" />
                  Full stack + AI-minded builder
                </div>
              </div>
            </div>

            <div className="mt-10 grid gap-4 sm:grid-cols-3 xl:max-w-[960px]">
              {heroMetrics.map((metric, index) => (
                <motion.article
                  key={metric.label}
                  className="panel-soft rounded-[24px] p-4"
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.4 }}
                  transition={{ duration: 0.45, delay: 0.1 + index * 0.08 }}
                >
                  <p className="font-mono text-[11px] uppercase tracking-[0.32em] text-[var(--muted)]">
                    {metric.label}
                  </p>
                  <p className="mt-3 text-base font-medium text-[var(--foreground)]">
                    {metric.value}
                  </p>
                </motion.article>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.15} className="relative z-10 lg:justify-self-end">
            <div className="relative mx-auto w-full max-w-[460px] xl:max-w-[560px] 2xl:max-w-[620px]">
              <motion.div
                className="panel-soft relative overflow-hidden rounded-[30px] p-6 sm:p-7 xl:p-8"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 8, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.35em] text-[var(--muted)]">
                      Current Focus
                    </p>
                    <h2 className="mt-3 text-xl font-semibold text-[var(--foreground)]">
                      Shipping clean products with speed and polish.
                    </h2>
                  </div>
                  <div className="rounded-full border border-[#78f9d1]/30 bg-[#78f9d1]/10 px-3 py-1 text-xs text-[#78f9d1]">
                    Active
                  </div>
                </div>

                <div className="mt-6 grid gap-4 sm:grid-cols-2">
                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-sm text-[var(--foreground)]">
                      <Code2 className="h-4 w-4 text-[#78f9d1]" />
                      Core stack
                    </div>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {["React", "Next.js", "Node.js", "MongoDB"].map((item) => (
                        <span key={item} className="chip">
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[24px] border border-white/10 bg-white/5 p-4">
                    <div className="flex items-center gap-2 text-sm text-[var(--foreground)]">
                      <ServerCog className="h-4 w-4 text-[#8ab4ff]" />
                      Specialty
                    </div>
                    <ul className="mt-4 space-y-3 text-sm text-[var(--muted)]">
                      <li>Realtime communication</li>
                      <li>Responsive UI architecture</li>
                      <li>AI-assisted tooling</li>
                    </ul>
                  </div>
                </div>

                <div className="mt-6 rounded-[24px] border border-white/10 bg-[linear-gradient(180deg,rgba(255,255,255,0.06),rgba(255,255,255,0.03))] p-4 font-mono text-sm">
                  <p className="text-[var(--foreground)]">$ deploy --focus=performance --style=clean</p>
                  <div className="mt-4 space-y-4">
                    {[
                      { label: "Frontend polish", value: "92%" },
                      { label: "Backend shipping", value: "88%" },
                      { label: "AI integration", value: "84%" },
                    ].map((item) => (
                      <div key={item.label} className="space-y-2">
                        <div className="flex items-center justify-between text-xs text-[var(--muted)]">
                          <span>{item.label}</span>
                          <span className="text-[var(--foreground)]">{item.value}</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/8">
                          <div
                            className="h-full rounded-full bg-[linear-gradient(90deg,#78f9d1_0%,#8ab4ff_100%)]"
                            style={{ width: item.value }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>

              <motion.div
                className="panel-soft absolute -left-3 top-8 hidden rounded-2xl px-4 py-3 text-sm text-[var(--foreground)] md:block"
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 6, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <Rocket className="h-4 w-4 text-[#ffb86f]" />
                  Fast iteration
                </div>
              </motion.div>

              <motion.div
                className="panel-soft absolute -bottom-4 right-2 hidden rounded-2xl px-4 py-3 text-sm text-[var(--foreground)] md:block"
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 7, repeat: Number.POSITIVE_INFINITY, ease: "easeInOut" }}
              >
                <div className="flex items-center gap-2">
                  <BadgeCheck className="h-4 w-4 text-[#78f9d1]" />
                  Hiring-ready UI
                </div>
              </motion.div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
