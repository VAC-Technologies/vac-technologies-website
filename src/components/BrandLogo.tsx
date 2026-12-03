import React from "react";

interface BrandLogoProps {
  variant?: "light" | "dark";
  decorative?: boolean;
}

export function BrandLogo({ variant = "light", decorative = false }: BrandLogoProps) {
  const isDark = variant === "dark";

  return (
    <span className="inline-flex items-center gap-2.5 select-none">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        role={decorative ? undefined : "img"}
        aria-label={decorative ? undefined : "VAC Technologies logo"}
        aria-hidden={decorative ? "true" : undefined}
        className="shrink-0"
      >
        <path
          d="M18 2L32 10V26L18 34L4 26V10L18 2Z"
          fill={isDark ? "#0A2240" : "#051428"}
          stroke={isDark ? "#26E6D9" : "#1249A8"}
          strokeWidth="1.5"
        />
        <path
          d="M18 2L32 10L18 18L4 10L18 2Z"
          fill={isDark ? "#1249A8" : "#0A2240"}
          fillOpacity="0.45"
        />
        <path
          d="M11.5 13L18 25.5L24.5 13"
          stroke="#26E6D9"
          strokeWidth="2.75"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="text-[17px] tracking-[-0.02em] leading-none">
        <span className={`font-extrabold ${isDark ? "text-white" : "text-[#051428]"}`}>
          VAC
        </span>{" "}
        <span className={`font-medium ${isDark ? "text-[#CBD5E1]" : "text-[#475569]"}`}>
          Technologies
        </span>
      </span>
    </span>
  );
}

export function GitHubIcon({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className={className}
    >
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z"
      />
    </svg>
  );
}
