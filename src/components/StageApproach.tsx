import { useState } from 'react';
import {
  APPROACH_PRINCIPLES,
  ENGAGEMENT_PHASES,
  VISUAL_ASSETS,
} from '../data/orvaneData';

export function StageApproach() {
  const [activePhaseIndex, setActivePhaseIndex] = useState(0);
  const activePhase = ENGAGEMENT_PHASES[activePhaseIndex];

  return (
    <section
      id="approach"
      aria-labelledby="approach-heading"
      className="border-t border-[#292929] bg-[#0B0B0B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Top split: Headline + Principles paired with restrained architectural studio photo */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-stretch">
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
                Stage 06 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> The ORVANE Approach
              </p>
              <h2
                id="approach-heading"
                className="mt-4 font-serif text-[clamp(2.1rem,4.2vw,3.75rem)] font-medium leading-[1.08] text-[#F5F5F5]"
              >
                Technology should solve problems. Not create more of them.
              </h2>
              <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-[#D4D4D4]">
                We begin with your business process, identify where intelligent systems
                can create value and engineer solutions around the way your business
                actually works.
              </p>
            </div>

            {/* Four operating principles */}
            <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-8 border-t border-[#292929] pt-8 sm:grid-cols-2">
              {APPROACH_PRINCIPLES.map((principle) => (
                <div key={principle.index}>
                  <p className="font-mono text-[12px] text-[#EF4937] tabular-nums">
                    {principle.index}
                  </p>
                  <h3 className="mt-2 font-serif text-[23px] font-medium leading-snug text-[#F5F5F5]">
                    {principle.title}
                  </h3>
                  <p className="mt-2 text-[14px] leading-[1.65] text-[#A5A5A5]">
                    {principle.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right column architectural photograph */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[340px] overflow-hidden border border-[#292929] bg-[#050505]">
              <img
                src={VISUAL_ASSETS.approachLight}
                alt="Minimalist dark concrete engineering studio atrium illuminated by a geometric skylight beam with subtle vermilion wall reflection."
                loading="lazy"
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-center"
              />
            </div>
          </div>
        </div>

        {/* Interactive 5-step Engagement Process */}
        <div className="mt-20 border-t border-[#292929] pt-14 md:mt-24">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-[12px] font-medium tracking-[0.12em] text-[#A5A5A5]">
                How an engagement works
              </p>
              <h3 className="mt-2 font-serif text-[28px] font-medium text-[#F5F5F5] md:text-[34px]">
                Discovery to handover.
              </h3>
            </div>
            <p className="text-[12px] text-[#A5A5A5]">
              Select any stage to inspect its deliverables.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Engagement process phases"
            className="mt-10 grid grid-cols-1 gap-px border border-[#292929] bg-[#292929] sm:grid-cols-2 lg:grid-cols-5"
          >
            {ENGAGEMENT_PHASES.map((phase, idx) => {
              const isSelected = idx === activePhaseIndex;
              return (
                <button
                  key={phase.name}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActivePhaseIndex(idx)}
                  className={`flex min-h-[96px] flex-col justify-between p-5 text-left transition-colors duration-200 ${
                    isSelected
                      ? 'bg-[#151515]'
                      : 'bg-[#0B0B0B] hover:bg-[#151515]/60'
                  }`}
                >
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-[#EF4937]' : 'text-[#737373]'
                    }`}
                  >
                    {phase.index}
                  </span>
                  <span
                    className={`mt-4 text-[16px] font-semibold ${
                      isSelected ? 'text-[#F5F5F5]' : 'text-[#A5A5A5]'
                    }`}
                  >
                    {phase.name}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="border-x border-b border-[#292929] bg-[#151515] p-6 md:p-8">
            <div className="grid grid-cols-1 gap-6 md:grid-cols-12 md:items-center">
              <div className="md:col-span-8">
                <p className="font-mono text-[12px] text-[#EF4937] tabular-nums">
                  Phase {activePhase.index} · {activePhase.name}
                </p>
                <p className="mt-2 text-[16px] leading-[1.7] text-[#F5F5F5]">
                  {activePhase.summary}
                </p>
              </div>
              <div className="border-t border-[#292929] pt-4 md:col-span-4 md:border-t-0 md:border-l md:pt-0 md:pl-8">
                <p className="text-[12px] text-[#A5A5A5]">Expected outcome</p>
                <p className="mt-1 text-[14px] font-medium text-[#F5F5F5]">
                  {activePhase.deliverable}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Pricing Policy */}
        <div className="mt-16 grid grid-cols-1 gap-6 border-t border-[#292929] pt-10 lg:grid-cols-12 lg:items-baseline">
          <div className="lg:col-span-4">
            <p className="text-[12px] font-medium tracking-[0.12em] text-[#A5A5A5]">
              Engagement Pricing Policy
            </p>
          </div>
          <div className="lg:col-span-8">
            <p className="font-serif text-[26px] font-medium leading-[1.3] text-[#F5F5F5] md:text-[30px]">
              Every engagement is scoped around your business requirements. You receive a
              clear proposal before implementation begins.
            </p>
            <p className="mt-4 max-w-2xl text-[14px] leading-[1.7] text-[#A5A5A5]">
              ORVANE does not publish fixed project prices. Custom pricing depends on
              workflow complexity, required integrations, data boundaries, human review
              requirements, and handover support. No invented ROI promises or fixed savings
              estimates.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
