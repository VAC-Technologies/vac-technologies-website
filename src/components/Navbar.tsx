"use client";

import React, { useEffect, useState } from "react";
import { ChevronRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { COMPANY_INFO, NAV_LINKS } from "@/data/site-content";
import { BrandLogo, GitHubIcon } from "./BrandLogo";

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Sync aria-current via native scroll-target-group (when supported) or IntersectionObserver fallback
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

  // Close mobile drawer on Escape
  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileMenuOpen]);

  return (
    <header className="sticky top-0 z-50 bg-white/95 backdrop-blur-md border-b border-[#DCE4EE]">
      {/* Subtle top utility strip */}
      <div className="hidden sm:block bg-[#F4F7FA] border-b border-[#DCE4EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-8 flex items-center justify-end gap-6 text-[12px] text-[#475569]">
          <span className="inline-flex items-center gap-1.5">
            <MapPin className="w-3.5 h-3.5 text-[#0C7A75]" aria-hidden="true" />
            {COMPANY_INFO.location}
          </span>
          <a
            href={COMPANY_INFO.phoneHref}
            className="inline-flex items-center gap-1.5 hover:text-[#1249A8] transition-colors"
          >
            <Phone className="w-3.5 h-3.5 text-[#0C7A75]" aria-hidden="true" />
            {COMPANY_INFO.phone}
          </a>
          <a
            href={`mailto:${COMPANY_INFO.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[#1249A8] transition-colors"
          >
            <Mail className="w-3.5 h-3.5 text-[#0C7A75]" aria-hidden="true" />
            {COMPANY_INFO.email}
          </a>
          <a
            href={COMPANY_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[#1249A8] transition-colors"
          >
            <GitHubIcon className="w-3.5 h-3.5 text-[#0C7A75]" />
            GitHub
          </a>
        </div>
      </div>

      {/* Main header bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        <a
          href="#top"
          className="rounded-md py-1"
          aria-label="VAC Technologies home"
        >
          <BrandLogo variant="light" decorative />
        </a>

        <nav
          aria-label="Primary"
          className="primary-nav-links hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-2 text-sm font-medium text-[#475569] hover:text-[#0F172A] transition-colors after:content-[''] after:absolute after:left-0 after:right-0 after:bottom-0.5 after:h-0.5 after:bg-[#1249A8] after:scale-x-0 after:origin-left after:transition-transform after:duration-200 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-[#051428] hover:bg-[#0A2240] text-white px-5 py-2.5 text-sm font-semibold transition-colors shadow-xs"
          >
            Let&apos;s build
            <ChevronRight className="w-4 h-4 text-[#26E6D9]" aria-hidden="true" />
          </a>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-[#DCE4EE] text-[#0F172A] hover:border-[#1249A8] hover:bg-[#F4F7FA] transition-colors"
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
          className="md:hidden border-t border-[#DCE4EE] bg-white px-4 py-4 space-y-1"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="px-3 py-3 rounded-lg text-sm font-medium text-[#0F172A] hover:bg-[#F4F7FA] hover:text-[#1249A8] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>
          <div className="pt-3 mt-2 border-t border-[#DCE4EE] flex flex-col gap-2">
            <a
              href="#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#051428] text-white px-5 py-3 text-sm font-semibold"
            >
              Let&apos;s build
              <ChevronRight className="w-4 h-4 text-[#26E6D9]" aria-hidden="true" />
            </a>
            <div className="flex flex-wrap items-center justify-between gap-2 px-2 pt-1 text-xs text-[#475569]">
              <a
                href={COMPANY_INFO.phoneHref}
                className="inline-flex items-center gap-1 font-medium text-[#0F172A]"
              >
                <Phone className="w-3.5 h-3.5 text-[#0C7A75]" aria-hidden="true" />
                {COMPANY_INFO.phone}
              </a>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="inline-flex items-center gap-1 font-medium text-[#1249A8]"
              >
                <Mail className="w-3.5 h-3.5 text-[#0C7A75]" aria-hidden="true" />
                {COMPANY_INFO.email}
              </a>
              <a
                href={COMPANY_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-[#1249A8]"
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
