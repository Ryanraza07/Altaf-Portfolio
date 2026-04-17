"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

import { navigation } from "@/data/portfolio";

import { AboutSection } from "./about-section";
import { AchievementsSection } from "./achievements-section";
import { ContactSection } from "./contact-section";
import { ExperienceSection } from "./experience-section";
import { Footer } from "./footer";
import { HeroSection } from "./hero-section";
import { ProjectsSection } from "./projects-section";
import { ScrollProgress } from "./scroll-progress";
import { SiteNavbar } from "./site-navbar";
import { SkillsSection } from "./skills-section";

const CursorGlow = dynamic(
  () => import("./cursor-glow").then((module) => module.CursorGlow),
  { ssr: false },
);

const PageIntro = dynamic(
  () => import("./page-intro").then((module) => module.PageIntro),
  { ssr: false },
);

export function PortfolioPage() {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const sectionIds = navigation.map((item) => item.id);
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => Boolean(section));

    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((first, second) => second.intersectionRatio - first.intersectionRatio);

        if (visibleEntries[0]) {
          setActiveSection(visibleEntries[0].target.id);
        }
      },
      {
        threshold: [0.2, 0.4, 0.6],
        rootMargin: "-28% 0px -42% 0px",
      },
    );

    sections.forEach((section) => observer.observe(section));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="relative isolate overflow-x-clip">
      <PageIntro />
      <CursorGlow />
      <ScrollProgress />
      <SiteNavbar activeSection={activeSection} />

      <div
        aria-hidden
        className="pointer-events-none fixed inset-x-0 top-[-8rem] -z-10 h-[34rem] bg-[radial-gradient(circle_at_top,rgba(120,249,209,0.18),transparent_58%)] blur-3xl"
      />
      <div
        aria-hidden
        className="pointer-events-none fixed bottom-[-10rem] right-[-8rem] -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgba(182,156,255,0.14),transparent_62%)] blur-3xl"
      />

      <main className="mx-auto flex w-full max-w-[1680px] flex-col gap-6 px-4 pb-20 pt-24 sm:px-6 sm:pt-28 lg:px-8 xl:px-10 2xl:px-12">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection />
        <ExperienceSection />
        <AchievementsSection />
        <ContactSection />
        <Footer />
      </main>
    </div>
  );
}
