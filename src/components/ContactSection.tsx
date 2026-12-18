"use client";

import React, { useState } from "react";
import { Check, Copy, Github, Linkedin, Mail, ArrowUpRight } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { PROFILE } from "@/data/profile";
import { MotionReveal } from "@/components/MotionReveal";

export function ContactSection() {
  const { t } = useLanguage();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencioso caso o navegador bloqueie clipboard
    }
  };

  return (
    <section id="contact" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <MotionReveal>
          <div className="relative overflow-hidden rounded-3xl border border-white/[0.08] bg-surface/80 p-8 backdrop-blur-md sm:p-12">
            {/* Subtle glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-accent-indigo/15 blur-[100px]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-accent-cyan/10 blur-[100px]"
            />

            <div className="relative">
              <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
                {t.contact.eyebrow}
              </span>
              <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
                {t.contact.title}
              </h2>
              <p className="mt-4 max-w-2xl text-base leading-relaxed text-text-secondary">
                {t.contact.subtitle}
              </p>

              {/* Direct social CTAs */}
              <div className="mt-8 flex flex-wrap gap-4">
                <a
                  href={PROFILE.links.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl bg-accent-gradient px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-accent-indigo/20 transition-all duration-200 hover:scale-[1.02]"
                >
                  <Linkedin className="h-4 w-4" />
                  {t.contact.linkedinCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>

                <a
                  href={PROFILE.links.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2.5 rounded-xl border border-white/[0.08] bg-[#0A0A0F]/80 px-6 py-3 text-sm font-semibold text-text-primary transition-all duration-200 hover:border-white/20 hover:bg-surface-hover"
                >
                  <Github className="h-4 w-4" />
                  {t.contact.githubCta}
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              {/* Professional email block */}
              <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-white/[0.08] bg-[#0A0A0F]/70 p-4 sm:flex-row sm:items-center sm:px-6">
                <div className="flex items-center gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-surface text-accent-cyan">
                    <Mail className="h-4 w-4" />
                  </div>
                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-text-secondary">
                      {t.contact.emailLabel}
                    </span>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="font-mono text-sm font-medium text-text-primary transition-colors hover:text-accent-cyan"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-lg border border-white/[0.08] bg-surface px-3.5 py-2 font-mono text-xs font-medium text-text-primary transition-colors hover:border-accent-cyan/40 hover:text-accent-cyan"
                  >
                    {copied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-accent-cyan" />
                        {t.contact.copiedEmail}
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" />
                        {t.contact.copyEmail}
                      </>
                    )}
                  </button>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/[0.08] bg-surface px-3.5 py-2 font-mono text-xs font-medium text-text-secondary transition-colors hover:border-white/20 hover:text-text-primary"
                  >
                    {t.contact.sendEmail}
                  </a>
                </div>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
