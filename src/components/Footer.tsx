"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="border-t border-white/[0.08] px-6 py-8">
      <div className="mx-auto max-w-6xl space-y-4">
        <div className="flex flex-col items-center justify-between gap-3 text-center sm:flex-row sm:text-left">
          <p className="font-mono text-xs text-text-secondary">{t.footer.rights}</p>
          <p className="font-mono text-xs text-text-secondary/80">
            {t.footer.builtWith}
          </p>
        </div>
        <p className="border-t border-white/[0.06] pt-4 text-center text-[11px] leading-relaxed text-text-secondary/75 sm:text-left">
          {t.footer.privacyNotice}
        </p>
      </div>
    </footer>
  );
}
