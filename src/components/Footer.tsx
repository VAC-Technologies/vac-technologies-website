"use client";

import React from "react";
import { Globe, Mail, MapPin, Phone } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/site-content";
import { BrandLogo, GitHubIcon } from "./BrandLogo";
import { useI18n } from "./I18nProvider";

export function Footer() {
  const { t } = useI18n();

  const navLabels: Record<(typeof NAV_LINKS)[number]["href"], string> = {
    "#services": t.nav.services,
    "#projects": t.nav.projects,
    "#tech-stack": t.nav.techStack,
    "#about": t.nav.about,
    "#contact": t.nav.contact,
  };

  return (
    <footer className="dark-surface bg-[#051428] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <a href="#top" aria-label="VAC Technologies back to top" className="inline-block rounded-md">
              <BrandLogo variant="dark" decorative />
            </a>
            <p className="mt-3 text-sm text-[#CBD5E1] max-w-sm">
              {t.footer.tagline}
            </p>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-x-6 gap-y-2">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm font-medium text-[#CBD5E1] hover:text-[#26E6D9] transition-colors py-1"
              >
                {navLabels[link.href]}
              </a>
            ))}
          </nav>

          <div className="flex flex-wrap items-center gap-4">
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-[#26E6D9] transition-colors py-1"
            >
              <Phone className="w-4 h-4 text-[#26E6D9]" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>

            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[#CBD5E1] hover:text-[#26E6D9] transition-colors py-1"
            >
              <Mail className="w-4 h-4 text-[#26E6D9]" aria-hidden="true" />
              {t.footer.emailLabel}
            </a>

            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0A2240] hover:border-[#26E6D9]/60 px-4 py-2 text-sm font-semibold text-white transition-colors"
            >
              <GitHubIcon className="w-4 h-4 text-[#26E6D9]" />
              GitHub
            </a>
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-[#CBD5E1]/75">
          <p>
            &copy; {COMPANY_INFO.copyrightYear} {COMPANY_INFO.name}. {t.footer.copyright}
          </p>
          <p className="inline-flex flex-wrap items-center gap-3">
            <a
              href={COMPANY_INFO.websiteUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[#26E6D9] transition-colors"
            >
              <Globe className="w-3.5 h-3.5 text-[#26E6D9]" aria-hidden="true" />
              {COMPANY_INFO.websiteLabel}
            </a>
            <span aria-hidden="true">&bull;</span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[#26E6D9]" aria-hidden="true" />
              {t.footer.engineeredIn}
            </span>
          </p>
        </div>
      </div>
    </footer>
  );
}
