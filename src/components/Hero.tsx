"use client";

import React from "react";
import Image from "next/image";
import { ChevronRight } from "lucide-react";
import { COMPANY_INFO } from "@/data/site-content";
import { GitHubIcon } from "./BrandLogo";
import { useI18n } from "./I18nProvider";

export function Hero() {
  const { t } = useI18n();

  return (
    <section
      id="top"
      tabIndex={-1}
      className="dark-surface relative overflow-hidden bg-[#051428] border-b border-[#0A2240]"
    >
      {/* Full-bleed architectural cityscape photograph (LCP image prioritized) */}
      <Image
        src="/images/hero-architecture.jpg"
        alt=""
        fill
        priority
        fetchPriority="high"
        sizes="100vw"
        className="object-cover object-right select-none"
      />

      {/* Directional left-to-right midnight navy gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(90deg, rgba(5, 20, 40, 0.95) 0%, rgba(5, 20, 40, 0.78) 54%, rgba(5, 20, 40, 0.25) 100%)",
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 md:hidden bg-gradient-to-t from-[#051428]/80 via-transparent to-[#051428]/40"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 sm:py-28 lg:py-32">
        <div className="max-w-2xl">
          <p className="font-mono text-xs sm:text-[13px] font-semibold tracking-[0.14em] uppercase text-[#26E6D9]">
            {t.hero.eyebrow}
          </p>

          <h1 className="mt-4 text-4xl sm:text-5xl lg:text-[3.375rem] font-extrabold tracking-[-0.025em] leading-[1.08] text-white">
            {t.hero.headline}
          </h1>

          <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#CBD5E1] max-w-xl">
            {t.hero.subheadline}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3.5">
            <a
              href="#contact"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-[#26E6D9] hover:bg-[#17CFC3] text-[#051428] px-6 py-3 text-sm sm:text-base font-bold transition-colors shadow-sm"
            >
              {t.hero.primaryCta}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-[#051428]/55 hover:bg-white/10 hover:border-white/50 text-white px-6 py-3 text-sm sm:text-base font-semibold backdrop-blur-xs transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-[#26E6D9]" />
              {t.hero.secondaryCta}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
