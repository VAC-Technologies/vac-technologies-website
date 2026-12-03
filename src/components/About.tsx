import React from "react";
import { ABOUT_PRINCIPLES, COMPANY_INFO } from "@/data/site-content";

export function About() {
  return (
    <section
      id="about"
      tabIndex={-1}
      className="bg-white py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left studio overview */}
          <div className="lg:col-span-6">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#0C7A75]">
              About VAC Technologies
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
              An agile Indian software studio built for real-world execution
            </h2>

            <p className="mt-5 text-base leading-relaxed text-[#475569]">
              Based in Karnataka, India, <strong className="font-semibold text-[#0F172A]">{COMPANY_INFO.name}</strong> is
              a software development and product innovation company bridging
              custom client engineering with original product creation.
            </p>

            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Whether shipping commuter-first Flutter applications or building
              modular Python automation backends, our team focuses on clean
              codebases, reliable delivery timelines, and software that remains
              easy to evolve long after launch.
            </p>

            <dl className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 rounded-[12px] border border-[#DCE4EE] bg-[#F4F7FA] p-5">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                  Base
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#0F172A]">
                  {COMPANY_INFO.location}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                  Focus
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#0F172A]">
                  Mobile, AI &amp; MVPs
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-wider text-[#0C7A75] font-semibold">
                  Model
                </dt>
                <dd className="mt-1 text-sm font-bold text-[#0F172A]">
                  Studio + R&amp;D Lab
                </dd>
              </div>
            </dl>
          </div>

          {/* Right 3 principle blocks with 4px left cobalt accent borders */}
          <div className="lg:col-span-6 space-y-5">
            {ABOUT_PRINCIPLES.map((principle) => (
              <div
                key={principle.title}
                className="rounded-r-[12px] border border-[#DCE4EE] border-l-4 border-l-[#1249A8] bg-[#F4F7FA]/65 p-6"
              >
                <h3 className="text-base sm:text-lg font-bold tracking-[-0.015em] text-[#0F172A]">
                  {principle.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {principle.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
