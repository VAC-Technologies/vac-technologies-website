import React from "react";
import { Cpu, Rocket, Smartphone } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/site-content";

function ServiceIcon({ name }: { name: ServiceItem["iconName"] }) {
  switch (name) {
    case "smartphone":
      return <Smartphone className="w-5 h-5" aria-hidden="true" />;
    case "cpu":
      return <Cpu className="w-5 h-5" aria-hidden="true" />;
    case "rocket":
      return <Rocket className="w-5 h-5" aria-hidden="true" />;
  }
}

export function Services() {
  return (
    <section
      id="services"
      tabIndex={-1}
      className="bg-white py-20 sm:py-24"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] uppercase text-[#0C7A75]">
            What We Build
          </p>
          <h2 className="mt-3 text-3xl sm:text-4xl font-bold tracking-[-0.025em] leading-[1.12] text-[#0F172A]">
            Full-stack software built for clarity and scale
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#475569]">
            From your initial product prototype to production cloud systems, we
            engineer every layer with architectural discipline.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          {SERVICES.map((service) => (
            <article
              key={service.id}
              className="group rounded-[12px] border border-[#DCE4EE] bg-white p-7 flex flex-col justify-between transition-all duration-200 hover:border-[#1249A8] hover:shadow-[0_12px_28px_-12px_rgba(18,73,168,0.18)]"
            >
              <div>
                <div className="flex items-center justify-between gap-4">
                  <span className="w-10 h-10 rounded-lg bg-[#051428] text-[#26E6D9] inline-flex items-center justify-center shrink-0">
                    <ServiceIcon name={service.iconName} />
                  </span>
                  <span className="font-mono text-[11px] font-medium tracking-wider uppercase text-[#0C7A75]">
                    {service.tag}
                  </span>
                </div>

                <h3 className="mt-6 text-lg font-bold tracking-[-0.015em] text-[#0F172A]">
                  {service.title}
                </h3>

                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  {service.description}
                </p>
              </div>

              <div className="mt-8">
                <span
                  aria-hidden="true"
                  className="block h-0.5 w-8 rounded-full bg-[#1249A8] transition-all duration-200 group-hover:w-14"
                />
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
