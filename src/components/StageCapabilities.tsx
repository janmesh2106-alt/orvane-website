import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CAPABILITIES } from '../data/orvaneData';
import { CapabilityVisual } from './CapabilityVisuals';

export function StageCapabilities() {
  const [activeId, setActiveId] = useState(CAPABILITIES[0].id);
  const active = CAPABILITIES.find((item) => item.id === activeId) ?? CAPABILITIES[0];

  return (
    <section
      id="capabilities"
      aria-labelledby="capabilities-heading"
      className="border-t border-[#292929] bg-[#0B0B0B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Section header */}
        <div className="max-w-3xl">
          <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
            Stage 04 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> Capabilities
          </p>
          <h2
            id="capabilities-heading"
            className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.85rem)] font-medium leading-[1.08] text-[#F5F5F5]"
          >
            Four disciplines engineered around operational reality.
          </h2>
        </div>

        {/* Interactive selector bar (functional tabs) */}
        <div
          role="tablist"
          aria-label="ORVANE capabilities"
          className="mt-14 grid grid-cols-1 gap-px bg-[#292929] border border-[#292929] sm:grid-cols-2 lg:grid-cols-4"
        >
          {CAPABILITIES.map((cap) => {
            const isActive = cap.id === active.id;
            return (
              <button
                key={cap.id}
                type="button"
                role="tab"
                id={`cap-tab-${cap.id}`}
                aria-selected={isActive}
                aria-controls={`cap-panel-${cap.id}`}
                onClick={() => setActiveId(cap.id)}
                className={`flex min-h-[112px] flex-col justify-between p-6 text-left transition-colors duration-200 ${
                  isActive
                    ? 'bg-[#151515] text-[#F5F5F5]'
                    : 'bg-[#0B0B0B] text-[#A5A5A5] hover:bg-[#151515]/60 hover:text-[#F5F5F5]'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={`font-mono text-[12px] tabular-nums ${
                      isActive ? 'text-[#EF4937]' : 'text-[#737373]'
                    }`}
                  >
                    {cap.index}
                  </span>
                  <span
                    className={`h-px w-6 transition-colors duration-200 ${
                      isActive ? 'bg-[#EF4937]' : 'bg-[#292929]'
                    }`}
                    aria-hidden="true"
                  />
                </div>
                <span className="mt-5 font-serif text-[23px] font-medium leading-tight text-[#F5F5F5]">
                  {cap.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Expanded interactive service experience */}
        <div
          role="tabpanel"
          id={`cap-panel-${active.id}`}
          aria-labelledby={`cap-tab-${active.id}`}
          className="mt-8 grid grid-cols-1 gap-8 border border-[#292929] bg-[#151515] p-6 md:p-10 lg:grid-cols-12 lg:items-stretch"
        >
          {/* Editorial description & scope */}
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <p className="font-mono text-[12px] text-[#EF4937] tabular-nums">
                {active.index}. {active.title}
              </p>
              <h3 className="mt-3 font-serif text-[28px] font-medium leading-[1.18] text-[#F5F5F5] md:text-[34px]">
                {active.subtitle}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#D4D4D4]">
                {active.description}
              </p>

              <ul className="mt-7 space-y-3 border-t border-[#292929] pt-6">
                {active.includes.map((entry) => (
                  <li key={entry} className="flex items-start gap-3 text-[14px] leading-[1.55] text-[#F5F5F5]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#EF4937]" aria-hidden="true" />
                    <span>{entry}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-8 space-y-4 border-t border-[#292929] pt-6">
              <p className="text-[13px] leading-[1.6] text-[#A5A5A5]">
                {active.businessContext}
              </p>
              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 text-[13px] font-semibold text-[#F5F5F5] transition-colors hover:text-[#EF4937]"
              >
                <span>Discuss {active.title.toLowerCase()}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Dedicated architectural visualization */}
          <div className="lg:col-span-7">
            <CapabilityVisual capabilityId={active.id} />
          </div>
        </div>
      </div>
    </section>
  );
}
