"use client";

import React from "react";
import { Code2, Database, Wrench } from "lucide-react";
import { useLanguage } from "@/context/LanguageContext";
import { SKILL_CATEGORIES } from "@/data/skills";
import { MotionReveal } from "@/components/MotionReveal";

const CATEGORY_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  frontend: Code2,
  backend: Database,
  workflow: Wrench,
};

export function StackSection() {
  const { locale, t } = useLanguage();

  return (
    <section id="stack" className="scroll-mt-20 px-6 py-24">
      <div className="mx-auto max-w-6xl">
        <MotionReveal>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-accent-cyan">
            {t.stack.eyebrow}
          </span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-text-primary sm:text-4xl">
            {t.stack.title}
          </h2>
          <p className="mt-3 max-w-2xl text-base text-text-secondary">
            {t.stack.subtitle}
          </p>
        </MotionReveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SKILL_CATEGORIES.map((category, index) => {
            const Icon = CATEGORY_ICONS[category.id] ?? Code2;
            return (
              <MotionReveal
                key={category.id}
                delay={0.08 + index * 0.08}
                className="h-full"
              >
                <div className="flex h-full flex-col rounded-2xl border border-white/[0.08] bg-surface/80 p-6 backdrop-blur-md transition-colors duration-200 hover:border-accent-indigo/40">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-[#0A0A0F] text-accent-cyan">
                      <Icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-text-primary">
                        {category.title[locale]}
                      </h3>
                      <p className="text-xs text-text-secondary">
                        {category.subtitle[locale]}
                      </p>
                    </div>
                  </div>

                  <div className="mt-6 flex flex-wrap gap-2.5">
                    {category.items.map((item) => {
                      const displayLabel = item.label
                        ? item.label[locale]
                        : item.name;
                      return (
                        <span
                          key={item.name}
                          className="inline-flex items-center rounded-lg border border-white/[0.08] bg-[#0A0A0F]/80 px-3 py-1.5 font-mono text-xs font-medium text-text-primary transition-all duration-200 hover:border-accent-cyan/40 hover:text-accent-cyan"
                        >
                          {displayLabel}
                        </span>
                      );
                    })}
                  </div>
                </div>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
