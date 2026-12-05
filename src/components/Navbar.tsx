"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/site-content";
import { BrandLogo, GitHubIcon } from "./BrandLogo";
import { useI18n } from "./I18nProvider";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  const { t } = useI18n();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLabels: Record<(typeof NAV_LINKS)[number]["href"], string> = {
    "#services": t.nav.services,
    "#projects": t.nav.projects,
    "#tech-stack": t.nav.techStack,
    "#about": t.nav.about,
    "#contact": t.nav.contact,
  };

  useEffect(() => {
    const navLinks = Array.from(
      document.querySelectorAll<HTMLAnchorElement>(".primary-nav-links a[href^='#']")
    );
    const sections = NAV_LINKS.map((link) =>
      document.querySelector<HTMLElement>(link.href)
    ).filter((el): el is HTMLElement => el !== null);

    if (navLinks.length === 0 || sections.length === 0) return;

    const supportsScrollTargetGroup =
      typeof CSS !== "undefined" && CSS.supports("scroll-target-group: auto");

    if (supportsScrollTargetGroup) {
      const syncAriaCurrent = () => {
        const currentLink = document.querySelector(".primary-nav-links a:target-current");
        navLinks.forEach((link) => {
          const isCurrent = link === currentLink;
          link.classList.toggle("target-current", isCurrent);
          if (isCurrent) {
            link.setAttribute("aria-current", "true");
          } else {
            link.removeAttribute("aria-current");
          }
        });
      };

      syncAriaCurrent();
      document.addEventListener("scrollend", syncAriaCurrent);
      return () => document.removeEventListener("scrollend", syncAriaCurrent);
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const isActive = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("target-current", isActive);
              if (isActive) {
                link.setAttribute("aria-current", "true");
              } else {
                link.removeAttribute("aria-current");
              }
            });
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-[var(--surface-header)] backdrop-blur-md border-b border-[var(--border-hairline)]">
      {/* Subtle top utility strip */}
      <div className="hidden sm:block bg-[var(--surface-alt)] border-b border-[var(--border-hairline)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-9 flex items-center justify-between gap-4 text-[12px] text-[var(--ink-secondary)]">
          <LanguageSwitcher />

          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" aria-hidden="true" />
              {t.nav.location}
            </span>
            <a
              href={COMPANY_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-link)] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" aria-hidden="true" />
              {COMPANY_INFO.phone}
            </a>
            <a
              href={`mailto:${COMPANY_INFO.email}`}
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-link)] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" aria-hidden="true" />
              {COMPANY_INFO.email}
            </a>
            <a
              href={COMPANY_INFO.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 hover:text-[var(--accent-link)] transition-colors"
            >
              <GitHubIcon className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" />
              GitHub
            </a>
          </div>
        </div>
      </div>

      {/* Main header bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
        <a
          href="#top"
          className="rounded-md py-1 shrink-0"
          aria-label="VAC Technologies home"
        >
          <BrandLogo variant="light" decorative />
        </a>

        <nav
          aria-label="Primary"
          className="primary-nav-links hidden lg:flex items-center gap-6"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors whitespace-nowrap after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-0.5 after:bg-[var(--accent-bar)] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {navLabels[link.href]}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2.5">
          <div className="sm:hidden">
            <LanguageSwitcher compact />
          </div>

          <ThemeToggle />

          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[var(--accent-cta-dark-bg)] hover:opacity-90 text-[var(--accent-cta-dark-fg)] px-5 py-2.5 text-sm font-semibold transition-opacity shadow-xs whitespace-nowrap"
          >
            {t.nav.cta}
            <ChevronRight className="w-4 h-4 text-[var(--accent-eyebrow)]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[var(--border-hairline)] text-[var(--ink-primary)] hover:border-[var(--accent-link)] hover:bg-[var(--surface-alt)] transition-colors"
          >
            {mobileMenuOpen ? (
              <X className="w-5 h-5" aria-hidden="true" />
            ) : (
              <Menu className="w-5 h-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div
          id="mobile-navigation"
          className="lg:hidden border-t border-[var(--border-hairline)] bg-[var(--surface-canvas)] px-4 py-4 space-y-1"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-sm font-medium text-[var(--ink-primary)] hover:bg-[var(--surface-alt)] hover:text-[var(--accent-link)] transition-colors"
              >
                {navLabels[link.href]}
              </a>
            ))}
          </nav>
          <div className="pt-3 mt-2 border-t border-[var(--border-hairline)] flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent-cta-dark-bg)] text-[var(--accent-cta-dark-fg)] px-5 py-3 text-sm font-semibold"
            >
              {t.nav.cta}
              <ChevronRight className="w-4 h-4" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-xs text-[var(--ink-secondary)]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-medium text-[var(--ink-primary)]"
              >
                <Phone className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" aria-hidden="true" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)]"
              >
                <Mail className="w-3.5 h-3.5 text-[var(--accent-eyebrow)]" aria-hidden="true" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={COMPANY_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[var(--accent-link)]"
              >
                <GitHubIcon className="w-3.5 h-3.5" />
                GitHub
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
