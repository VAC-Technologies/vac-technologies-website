"use client";

import React from "react";
import { Languages } from "lucide-react";
import { LOCALE_OPTIONS } from "@/data/translations";
import { useI18n } from "./I18nProvider";

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const { locale, setLocale, t } = useI18n();

  return (
    <div
      role="group"
      aria-label={t.nav.languageLabel}
      className="inline-flex items-center gap-0.5 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-alt)] p-0.5"
    >
      <Languages
        className="w-3.5 h-3.5 text-[var(--accent-eyebrow)] ml-2 mr-1 shrink-0 hidden sm:block"
        aria-hidden="true"
      />
      {LOCALE_OPTIONS.map((opt) => {
        const active = locale === opt.code;
        return (
          <button
            key={opt.code}
            type="button"
            lang={opt.code}
            aria-label={opt.ariaLabel}
            aria-pressed={active}
            onClick={() => setLocale(opt.code)}
            className={`px-2.5 py-1 rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
              active
                ? "bg-[var(--accent-cta-dark-bg)] text-[var(--accent-cta-dark-fg)] shadow-xs"
                : "text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
            } ${compact ? "px-2 py-1 text-[11px]" : ""}`}
          >
            {compact ? opt.shortLabel : opt.nativeLabel}
          </button>
        );
      })}
    </div>
  );
}
