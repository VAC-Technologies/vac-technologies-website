"use client";

import React, { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { useI18n } from "./I18nProvider";

const STORAGE_KEY = "color-scheme";

function getSystemScheme(): "light" | "dark" {
  return window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
}

function getMetaElement(): HTMLMetaElement | null {
  return document.querySelector<HTMLMetaElement>('meta[name="color-scheme"]');
}

export function ThemeToggle() {
  const { t } = useI18n();

  // Keep meta[name="color-scheme"] synchronized if another tab updates localStorage
  useEffect(() => {
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY) return;
      const meta = getMetaElement();
      if (!meta) return;
      meta.content =
        event.newValue === "light" || event.newValue === "dark"
          ? event.newValue
          : "light dark";
    };

    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const handleToggle = () => {
    const meta = getMetaElement();
    const system = getSystemScheme();

    let stored: string | null = null;
    try {
      stored = localStorage.getItem(STORAGE_KEY);
    } catch {
      stored = meta?.content === "light" || meta?.content === "dark" ? meta.content : null;
    }

    const currentlyRendered: "light" | "dark" =
      stored === "light" || stored === "dark" ? stored : system;
    const target: "light" | "dark" =
      currentlyRendered === "dark" ? "light" : "dark";

    let nextContent: "light" | "dark" | "light dark" = "light dark";
    try {
      if (target !== system) {
        localStorage.setItem(STORAGE_KEY, target);
        nextContent = target;
      } else {
        localStorage.removeItem(STORAGE_KEY);
        nextContent = "light dark";
      }
    } catch {
      nextContent = target;
    }

    if (meta) {
      meta.content = nextContent;
    }
  };

  return (
    <button
      type="button"
      onClick={handleToggle}
      className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-[var(--border-hairline)] bg-[var(--surface-card)] text-[var(--ink-primary)] hover:border-[var(--accent-link)] transition-colors cursor-pointer shrink-0"
      title={t.nav.themeLabel}
    >
      {/* Shown when currently rendered light -> action switches to dark */}
      <span className="theme-only-light items-center justify-center">
        <Moon className="w-4 h-4" aria-hidden="true" />
        <span className="visually-hidden">{t.nav.switchToDark}</span>
      </span>

      {/* Shown when currently rendered dark -> action switches to light */}
      <span className="theme-only-dark items-center justify-center">
        <Sun className="w-4 h-4 text-[#26E6D9]" aria-hidden="true" />
        <span className="visually-hidden">{t.nav.switchToLight}</span>
      </span>
    </button>
  );
}
