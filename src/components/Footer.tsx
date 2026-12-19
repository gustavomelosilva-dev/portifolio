"use client";

import { ExternalLink, Github, Linkedin, ShieldCheck } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { getSafeExternalUrl } from "@/lib/security";

const AUTHOR_LINKS = {
  github: getSafeExternalUrl("https://github.com/gustavomelosilva-dev"),
  linkedin: getSafeExternalUrl("https://www.linkedin.com/in/gustavomelosilva-dev/"),
  portfolio: getSafeExternalUrl("https://portifolio-six-kappa-92.vercel.app/"),
};

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="mt-12 border-t border-white/[0.08] bg-background/80">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* LGPD / Marco Civil transparency notice */}
        <div className="flex items-start gap-2.5 rounded-xl border border-white/[0.06] bg-surface/70 px-4 py-3 text-xs text-text-secondary">
          <ShieldCheck
            className="mt-0.5 h-4 w-4 shrink-0 text-accent-cyan"
            aria-hidden="true"
          />
          <p className="leading-relaxed">{t.footer.lgpdNotice}</p>
        </div>

        {/* Author & Links */}
        <div className="mt-5 flex flex-col items-start justify-between gap-4 text-xs text-text-secondary sm:flex-row sm:items-center">
          <p>
            {t.footer.rights}{" "}
            <span className="font-semibold text-text-primary">
              Gustavo Melo Silva
            </span>{" "}
            — {t.footer.authorRole}
          </p>

          <div className="flex flex-wrap items-center gap-4">
            {AUTHOR_LINKS.github && (
              <a
                href={AUTHOR_LINKS.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
              >
                <Github className="h-3.5 w-3.5" aria-hidden="true" />
                <span>GitHub</span>
              </a>
            )}
            {AUTHOR_LINKS.linkedin && (
              <a
                href={AUTHOR_LINKS.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-text-primary"
              >
                <Linkedin className="h-3.5 w-3.5" aria-hidden="true" />
                <span>LinkedIn</span>
              </a>
            )}
            {AUTHOR_LINKS.portfolio && (
              <a
                href={AUTHOR_LINKS.portfolio}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-accent-cyan"
              >
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Portfolio</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
