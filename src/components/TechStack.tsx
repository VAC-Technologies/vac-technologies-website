import React from "react";
import { TECH_STACK, WORKFLOW_STEPS } from "@/data/site-content";

export function TechStack() {
  return (
    <section
      id="tech-stack"
      tabIndex={-1}
      className="dark-surface bg-[#051428] text-white py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Engineering Approach Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#26E6D9]">
              Engineering Approach
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-white">
              How we take software from concept to production
            </h2>
          </div>

          <p className="lg:col-span-5 text-sm sm:text-base leading-relaxed text-[#CBD5E1]">
            Pragmatic tools chosen for maintainability, cross-platform reach,
            and predictable production performance.
          </p>
        </div>

        {/* 3-Step Delivery Timeline */}
        <div className="mt-14 relative">
          {/* Continuous desktop hairline rule behind nodes */}
          <div
            aria-hidden="true"
            className="hidden md:block absolute top-[18px] left-0 right-0 h-px bg-[#1E3A5F]"
          />

          <ol className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-10 relative">
            {WORKFLOW_STEPS.map((item) => (
              <li key={item.step} className="relative">
                <span className="font-mono text-xs font-semibold tracking-wider text-[#26E6D9] bg-[#0A2240] border border-[#26E6D9]/45 rounded-full w-9 h-9 inline-flex items-center justify-center relative z-10">
                  {item.step}
                </span>

                <h3 className="mt-5 text-lg font-bold tracking-[-0.015em] text-white">
                  {item.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#CBD5E1]">
                  {item.description}
                </p>
              </li>
            ))}
          </ol>
        </div>

        {/* Core Technology Stack Grid */}
        <div className="mt-16 pt-14 border-t border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#26E6D9]">
              Core Technology Stack
            </p>
            <p className="text-xs text-[#CBD5E1]/80 font-mono">
              Mobile &bull; Backend &amp; AI &bull; Web &bull; Cloud Data
            </p>
          </div>

          <ul className="mt-6 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {TECH_STACK.map((tech) => (
              <li
                key={tech.name}
                className="rounded-[12px] border border-white/12 bg-[#0A2240]/75 hover:border-[#26E6D9]/60 px-5 py-4 transition-colors"
              >
                <p className="text-sm sm:text-base font-bold text-white">
                  {tech.name}
                </p>
                <p className="mt-1 font-mono text-[11px] tracking-wide text-[#CBD5E1]/80">
                  {tech.category}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
