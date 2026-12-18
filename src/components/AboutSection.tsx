"use client";

import React from "react";
import { GraduationCap, Layers, Languages } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { MotionReveal } from "@/components/MotionReveal";

const CARD_ICONS = [GraduationCap, Layers, Languages] as const;

export function AboutSection() {
  const { t } = useLanguage();

  return (
    <section id="about" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            {t.about.eyebrow}
          </span>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {t.about.title}
          </h2>
        </MotionReveal>

        <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
          <MotionReveal delay={0.08} className="space-y-5 lg:col-span-6">
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {t.about.paragraph1}
            </p>
            <p className="text-base leading-relaxed text-text-secondary sm:text-lg">
              {t.about.paragraph2}
            </p>
          </MotionReveal>

          <div className="grid gap-4 sm:grid-cols-3 lg:col-span-6 lg:grid-cols-1">
            {t.about.cards.map((card, index) => {
              const Icon = CARD_ICONS[index];
              return (
                <MotionReveal key={card.label} delay={0.12 + index * 0.06}>
                  <div className="group rounded-2xl border border-white/[0.08] bg-surface/80 p-5 backdrop-blur-md transition-all duration-200 hover:border-accent-indigo/40 hover:bg-surface-hover">
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0A0A0F] text-accent-cyan transition-colors group-hover:border-accent-cyan/40">
                        <Icon className="h-5 w-5" />
                      </div>
                      <div>
                        <span className="font-mono text-xs uppercase tracking-wider text-text-secondary">
                          {card.label}
                        </span>
                        <h3 className="mt-0.5 text-base font-semibold text-text-primary">
                          {card.value}
                        </h3>
                        <p className="mt-1 text-sm text-text-secondary">
                          {card.detail}
                        </p>
                      </div>
                    </div>
                  </div>
                </MotionReveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
