"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section
      id="top"
      className="relative flex min-h-[92vh] items-center justify-center overflow-hidden px-6 pt-24 pb-16"
    >
      {/* Subtle ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10"
      >
        <div className="absolute left-1/2 top-1/4 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent-indigo/15 blur-[130px]" />
        <div className="absolute right-1/4 bottom-1/4 h-[320px] w-[320px] rounded-full bg-accent-cyan/10 blur-[120px]" />
        <div className="bg-grid-pattern absolute inset-0 opacity-[0.18]" />
      </div>

      <div className="mx-auto w-full max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-2.5 rounded-full border border-white/[0.08] bg-surface/80 px-4 py-1.5 backdrop-blur-md"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent-cyan opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent-cyan" />
          </span>
          <span className="font-mono text-xs font-medium tracking-wide text-text-primary">
            {t.hero.status}
          </span>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="mt-7"
        >
          <p className="font-mono text-sm font-medium uppercase tracking-widest text-accent-cyan">
            {t.hero.role}
          </p>
          <h1 className="mt-3 text-4xl font-bold tracking-tight text-text-primary sm:text-6xl lg:text-7xl">
            <span className="bg-gradient-to-r from-text-primary via-text-primary to-text-secondary bg-clip-text text-transparent">
              {t.hero.headline}
            </span>
          </h1>
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
          className="mt-6 max-w-2xl text-lg leading-relaxed text-text-secondary sm:text-xl"
        >
          {t.hero.subheadline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
          className="mt-9 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group inline-flex items-center gap-2 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-indigo/20 transition-all duration-200 hover:scale-[1.02] hover:shadow-accent-cyan/25"
          >
            {t.hero.ctaProjects}
            <ArrowDownRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>

          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-xl border border-white/[0.08] bg-surface/80 px-6 py-3 text-sm font-semibold text-text-primary backdrop-blur-md transition-all duration-200 hover:border-white/20 hover:bg-surface-hover"
          >
            <Mail className="h-4 w-4 text-accent-cyan" />
            {t.hero.ctaContact}
          </a>

          <div className="flex items-center gap-2.5 sm:ml-2">
            <a
              href={PROFILE.links.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.githubAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-surface/80 text-text-secondary backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-indigo/50 hover:text-text-primary"
            >
              <Github className="h-5 w-5" />
            </a>
            <a
              href={PROFILE.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={t.hero.linkedinAria}
              className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-white/[0.08] bg-surface/80 text-text-secondary backdrop-blur-md transition-all duration-200 hover:-translate-y-0.5 hover:border-accent-cyan/50 hover:text-text-primary"
            >
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
