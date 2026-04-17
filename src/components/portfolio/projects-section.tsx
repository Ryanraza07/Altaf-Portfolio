"use client";

import Image from "next/image";
import { ExternalLink, FolderGit2, Sparkles } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";

import { projects } from "@/data/portfolio";

import { SectionShell } from "./section-shell";

export function ProjectsSection() {
  const reduceMotion = useReducedMotion();

  return (
    <SectionShell
      id="projects"
      eyebrow="Projects"
      title="Featured work with an emphasis on real product use."
      description="I care most about projects that prove execution: multi-user collaboration, clear UI decisions, clean deployment paths, and enough technical depth to matter in interviews and on the job."
    >
      <div className="grid gap-6 xl:grid-cols-2">
        {projects.map((project, index) => (
          <motion.article
            key={project.name}
            className="panel-soft group overflow-hidden rounded-[28px] p-0"
            initial={reduceMotion ? { opacity: 1 } : { opacity: 0, y: 20 }}
            whileInView={reduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, delay: index * 0.08 }}
          >
            <div className="relative aspect-[16/10] overflow-hidden border-b border-white/10">
              <Image
                src={project.image}
                alt={`${project.name} preview`}
                fill
                sizes="(max-width: 1279px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                priority={index === 0}
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,transparent_0%,rgba(3,7,18,0.08)_52%,rgba(3,7,18,0.88)_100%)]" />
              <div className="absolute left-4 top-4 rounded-full border border-white/10 bg-black/30 px-3 py-1 text-xs text-white/80 backdrop-blur-xl">
                {project.role}
              </div>
            </div>

            <div className="p-6 sm:p-7">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <h3 className="text-2xl font-semibold text-[var(--foreground)]">
                    {project.name}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-[var(--muted)]">
                    {project.description}
                  </p>
                </div>

                <div className="hidden items-center gap-2 sm:flex">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} live project`}
                    className="panel-soft flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <ExternalLink className="h-4 w-4" />
                  </a>
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Open ${project.name} GitHub repository`}
                    className="panel-soft flex h-11 w-11 items-center justify-center rounded-full transition-transform duration-300 hover:-translate-y-0.5"
                  >
                    <FolderGit2 className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <ul className="mt-6 space-y-3">
                {project.highlights.map((highlight) => (
                  <li
                    key={highlight}
                    className="flex items-start gap-3 text-sm leading-7 text-[var(--muted)]"
                  >
                    <Sparkles className="mt-1 h-4 w-4 shrink-0 text-[#78f9d1]" />
                    <span>{highlight}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <span key={item} className="chip">
                    {item}
                  </span>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3 sm:hidden">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary"
                >
                  Live Link
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-secondary"
                >
                  GitHub
                </a>
              </div>

              <div className="mt-7 hidden flex-wrap gap-3 sm:flex">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-primary"
                >
                  Live Link
                  <ExternalLink className="h-4 w-4" />
                </a>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="button-secondary"
                >
                  GitHub
                </a>
              </div>
            </div>
          </motion.article>
        ))}
      </div>
    </SectionShell>
  );
}
