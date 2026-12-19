"use client";

import React from "react";
import { ExternalLink, FolderKanban, Github, BarChart3, Users, Clock } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROJECTS, Project } from "@/data/projects";
import { MotionReveal } from "@/components/MotionReveal";
import { getSafeExternalUrl, getSafeImageSrc } from "@/lib/security";

const PROJECT_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  taskflow: FolderKanban,
  financetrack: BarChart3,
  clienthub: Users,
};

function ProjectCard({ project, index }: { project: Project; index: number }) {
  const { locale, t } = useLanguage();
  const Icon = PROJECT_ICONS[project.id] ?? FolderKanban;
  const isInDevelopment = project.status === "in-development";
  const safeImage = getSafeImageSrc(project.image);
  const safeDemoUrl = getSafeExternalUrl(project.demoUrl);
  const safeGithubUrl = getSafeExternalUrl(project.githubUrl);

  return (
    <MotionReveal delay={0.08 + index * 0.08} className="h-full">
      <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-white/[0.08] bg-surface/80 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-accent-indigo/40 hover:shadow-xl hover:shadow-accent-indigo/5">
        {/* Visual preview / blueprint */}
        <div className="relative flex h-44 items-center justify-center overflow-hidden border-b border-white/[0.08] bg-[#0D0D14]">
          {safeImage ? (
            <img
              src={safeImage}
              alt={project.title}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <>
              <div className="bg-grid-pattern absolute inset-0 opacity-30" />
              <div className="absolute -right-8 -top-8 h-32 w-32 rounded-full bg-accent-indigo/15 blur-2xl transition-opacity duration-300 group-hover:opacity-90" />
              <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-accent-cyan/10 blur-2xl" />
              <div className="relative flex flex-col items-center gap-2.5 text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-white/[0.1] bg-surface/90 text-accent-cyan shadow-inner transition-transform duration-300 group-hover:scale-105">
                  <Icon className="h-6 w-6" />
                </div>
                <span className="font-mono text-[11px] uppercase tracking-widest text-text-secondary/80">
                  {isInDevelopment
                    ? t.projects.previewLabel
                    : t.projects.livePreviewLabel}
                </span>
              </div>
            </>
          )}

          {/* Status badge */}
          <div className="absolute left-4 top-4">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/[0.1] bg-[#0A0A0F]/85 px-3 py-1 font-mono text-[11px] font-medium text-text-primary backdrop-blur-md">
              {isInDevelopment ? (
                <Clock className="h-3 w-3 text-accent-cyan" />
              ) : (
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
              )}
              {isInDevelopment ? t.projects.statusLabel : t.projects.completedLabel}
            </span>
          </div>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-6">
          <span className="font-mono text-xs font-medium text-accent-cyan">
            {project.category[locale]}
          </span>
          <h3 className="mt-1.5 text-xl font-bold tracking-tight text-text-primary">
            {project.title}
          </h3>
          <p className="mt-3 flex-1 text-sm leading-relaxed text-text-secondary">
            {project.description[locale]}
          </p>

          {/* Planned stack */}
          <div className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((tech) => (
              <span
                key={tech}
                className="rounded-md border border-white/[0.08] bg-[#0A0A0F]/70 px-2.5 py-1 font-mono text-[11px] text-text-secondary"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action buttons */}
          <div className="mt-6 flex items-center gap-3 border-t border-white/[0.08] pt-5">
            {safeDemoUrl ? (
              <a
                href={safeDemoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-accent-gradient px-4 py-2.5 text-xs font-semibold text-white transition-opacity hover:opacity-90"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.projects.demoBtn}
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={t.projects.soonTooltip}
                className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0A0F]/50 px-4 py-2.5 text-xs font-medium text-text-secondary/60"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {t.projects.demoBtn}
              </button>
            )}

            {safeGithubUrl ? (
              <a
                href={safeGithubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0A0F]/80 px-4 py-2.5 text-xs font-semibold text-text-primary transition-colors hover:border-white/20 hover:bg-surface-hover"
              >
                <Github className="h-3.5 w-3.5" />
                {t.projects.githubBtn}
              </a>
            ) : (
              <button
                type="button"
                disabled
                title={t.projects.soonTooltip}
                className="inline-flex flex-1 cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/[0.08] bg-[#0A0A0F]/50 px-4 py-2.5 text-xs font-medium text-text-secondary/60"
              >
                <Github className="h-3.5 w-3.5" />
                {t.projects.githubBtn}
              </button>
            )}
          </div>
        </div>
      </article>
    </MotionReveal>
  );
}

export function ProjectsSection() {
  const { t } = useLanguage();

  return (
    <section id="projects" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            {t.projects.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {t.projects.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-text-secondary">
            {t.projects.subtitle}
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PROJECTS.map((project, index) => (
            <ProjectCard key={project.id} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
