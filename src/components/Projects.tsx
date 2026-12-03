import React from "react";
import { ArrowUpRight } from "lucide-react";
import { COMPANY_INFO, PROJECTS, type ProjectItem } from "@/data/site-content";

function ProjectDiagram({ type }: { type: ProjectItem["diagramType"] }) {
  if (type === "transit") {
    return (
      <div
        aria-hidden="true"
        className="aspect-[15/7] w-full bg-[#EAF0F6] border-b border-[#DCE4EE] relative overflow-hidden"
      >
        <svg
          viewBox="0 0 600 280"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
          preserveAspectRatio="xMidYMid slice"
        >
          <defs>
            <pattern
              id="transit-grid"
              width="28"
              height="28"
              patternUnits="userSpaceOnUse"
            >
              <path
                d="M 28 0 L 0 0 0 28"
                fill="none"
                stroke="#DCE4EE"
                strokeWidth="1"
              />
            </pattern>
            <linearGradient id="route-grad" x1="88" y1="210" x2="508" y2="72" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#051428" />
              <stop offset="60%" stopColor="#1249A8" />
              <stop offset="100%" stopColor="#0C7A75" />
            </linearGradient>
          </defs>

          <rect width="600" height="280" fill="url(#transit-grid)" />

          {/* Secondary guide lines */}
          <line x1="170" y1="45" x2="365" y2="238" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
          <line x1="88" y1="212" x2="508" y2="72" stroke="#CBD5E1" strokeWidth="1" strokeDasharray="3 5" />

          {/* Floating transit status pill */}
          <g filter="drop-shadow(0 4px 12px rgba(5,20,40,0.06))">
            <rect x="44" y="34" width="166" height="44" rx="8" fill="#FFFFFF" stroke="#DCE4EE" />
            <circle cx="64" cy="50" r="5" fill="#0C7A75" />
            <rect x="78" y="46" width="108" height="7" rx="3.5" fill="#051428" />
            <rect x="78" y="60" width="76" height="5" rx="2.5" fill="#CBD5E1" />
          </g>

          {/* Route curve */}
          <path
            d="M 88 212 C 165 212, 185 112, 265 114 C 345 116, 365 176, 428 164 C 468 156, 488 106, 508 72"
            stroke="url(#route-grad)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />

          {/* Transit nodes */}
          <circle cx="88" cy="212" r="7" fill="#FFFFFF" stroke="#051428" strokeWidth="3" />
          <circle cx="265" cy="114" r="6.5" fill="#FFFFFF" stroke="#1249A8" strokeWidth="3" />
          <circle cx="428" cy="164" r="6.5" fill="#FFFFFF" stroke="#0C7A75" strokeWidth="3" />

          {/* Active destination node */}
          <circle cx="508" cy="72" r="14" fill="#26E6D9" fillOpacity="0.22" />
          <circle cx="508" cy="72" r="8" fill="#051428" stroke="#26E6D9" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="aspect-[15/7] w-full bg-[#EAF0F6] border-b border-[#DCE4EE] relative overflow-hidden"
    >
      <svg
        viewBox="0 0 600 280"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="w-full h-full"
        preserveAspectRatio="xMidYMid slice"
      >
        <defs>
          <pattern
            id="engine-grid"
            width="28"
            height="28"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 28 0 L 0 0 0 28"
              fill="none"
              stroke="#DCE4EE"
              strokeWidth="1"
            />
          </pattern>
        </defs>

        <rect width="600" height="280" fill="url(#engine-grid)" />

        {/* Architecture edges */}
        <line x1="158" y1="140" x2="225" y2="140" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="280" y1="84" x2="280" y2="114" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="280" y1="166" x2="280" y2="196" stroke="#94A3B8" strokeWidth="1.5" />
        <line x1="335" y1="140" x2="395" y2="140" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M 488 140 L 516 94" stroke="#94A3B8" strokeWidth="1.5" />
        <path d="M 488 140 L 516 186" stroke="#94A3B8" strokeWidth="1.5" />

        {/* Input block */}
        <rect x="64" y="114" width="94" height="52" rx="8" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="1.5" />
        <text
          x="111"
          y="144"
          textAnchor="middle"
          fill="#475569"
          fontSize="13"
          fontFamily="ui-monospace, monospace"
        >
          input
        </text>

        {/* Top API node */}
        <rect x="235" y="42" width="90" height="42" rx="8" fill="#FFFFFF" stroke="#0C7A75" strokeWidth="1.5" />
        <text
          x="280"
          y="67"
          textAnchor="middle"
          fill="#0C7A75"
          fontSize="13"
          fontFamily="ui-monospace, monospace"
        >
          api
        </text>

        {/* Central Engine block */}
        <rect x="225" y="114" width="110" height="52" rx="8" fill="#051428" stroke="#1249A8" strokeWidth="1.5" />
        <text
          x="280"
          y="144"
          textAnchor="middle"
          fill="#26E6D9"
          fontSize="14"
          fontWeight="600"
          fontFamily="ui-monospace, monospace"
        >
          engine
        </text>

        {/* Bottom Jobs node */}
        <rect x="235" y="196" width="90" height="42" rx="8" fill="#FFFFFF" stroke="#1249A8" strokeWidth="1.5" />
        <text
          x="280"
          y="221"
          textAnchor="middle"
          fill="#1249A8"
          fontSize="13"
          fontFamily="ui-monospace, monospace"
        >
          jobs
        </text>

        {/* Output block */}
        <rect x="395" y="114" width="94" height="52" rx="8" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="1.5" />
        <text
          x="442"
          y="144"
          textAnchor="middle"
          fill="#475569"
          fontSize="13"
          fontFamily="ui-monospace, monospace"
        >
          output
        </text>

        {/* Downstream targets */}
        <rect x="516" y="68" width="54" height="44" rx="8" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="1.5" />
        <rect x="516" y="168" width="54" height="44" rx="8" fill="#FFFFFF" stroke="#DCE4EE" strokeWidth="1.5" />
      </svg>
    </div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      tabIndex={-1}
      className="bg-[#F4F7FA] border-y border-[#DCE4EE] py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#0C7A75]">
              Innovation Lab
            </p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
              Featured Projects
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#475569]">
              Original products and engineering platforms we design, build, and
              maintain in the open.
            </p>
          </div>

          <a
            href={COMPANY_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1249A8] hover:underline underline-offset-4 shrink-0 py-1"
          >
            All repositories on GitHub
            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
          </a>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-8">
          {PROJECTS.map((project) => (
            <article
              key={project.id}
              className="group rounded-[12px] border border-[#DCE4EE] bg-white overflow-hidden flex flex-col transition-all duration-200 hover:border-[#1249A8] hover:shadow-[0_14px_32px_-14px_rgba(18,73,168,0.18)]"
            >
              <ProjectDiagram type={project.diagramType} />

              <div className="p-7 flex-1 flex flex-col">
                <p className="font-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[#0C7A75]">
                  {project.category}
                </p>

                <h3 className="mt-2.5 text-xl font-bold tracking-[-0.015em] text-[#0F172A]">
                  {project.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {project.description}
                </p>

                <ul
                  aria-label={`${project.title} technologies`}
                  className="mt-5 flex flex-wrap gap-2"
                >
                  {project.tags.map((tag) => (
                    <li
                      key={tag}
                      className="font-mono text-xs text-[#475569] bg-[#F4F7FA] border border-[#DCE4EE] rounded-md px-2.5 py-1"
                    >
                      {tag}
                    </li>
                  ))}
                </ul>

                <div className="mt-auto pt-6">
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1249A8] hover:underline underline-offset-4 py-1"
                  >
                    View repository
                    <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
