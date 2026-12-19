import { useState } from 'react';
import { ArrowRight, Unlink, Workflow } from 'lucide-react';
import { FRICTION_POINTS } from '../data/orvaneData';

type FlowMode = 'fragmented' | 'connected';

export function StageProblem() {
  const [selectedId, setSelectedId] = useState<string>(FRICTION_POINTS[0].id);
  const [mode, setMode] = useState<FlowMode>('fragmented');

  const activePoint =
    FRICTION_POINTS.find((point) => point.id === selectedId) ?? FRICTION_POINTS[0];

  return (
    <section
      id="problem"
      aria-labelledby="problem-heading"
      className="border-t border-[#292929] bg-[#0B0B0B] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Editorial section header */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
              Stage 02 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> The Problem
            </p>
            <h2
              id="problem-heading"
              className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.85rem)] font-medium leading-[1.08] text-[#F5F5F5]"
            >
              Your people should not spend their day connecting your software.
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            {/* Functional interactive segmented toggle */}
            <div
              role="group"
              aria-label="Operational scenario view"
              className="inline-flex border border-[#292929] bg-[#151515] p-1"
            >
              <button
                type="button"
                onClick={() => setMode('fragmented')}
                className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  mode === 'fragmented'
                    ? 'bg-[#EF4937] text-[#F5F5F5]'
                    : 'text-[#A5A5A5] hover:text-[#F5F5F5]'
                }`}
              >
                <Unlink className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Manual Reality</span>
              </button>
              <button
                type="button"
                onClick={() => setMode('connected')}
                className={`inline-flex min-h-[40px] items-center gap-2 px-4 py-2 text-[12px] font-medium whitespace-nowrap shrink-0 transition-colors duration-200 ${
                  mode === 'connected'
                    ? 'bg-[#F5F5F5] text-[#0B0B0B]'
                    : 'text-[#A5A5A5] hover:text-[#F5F5F5]'
                }`}
              >
                <Workflow className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Connected Flow</span>
              </button>
            </div>
          </div>
        </div>

        {/* Interactive split: 7 friction points index + live fragmentation canvas */}
        <div className="mt-14 grid grid-cols-1 gap-10 lg:mt-16 lg:grid-cols-12 lg:items-stretch">
          {/* Left column: selectable operational friction list */}
          <div className="lg:col-span-5">
            <div className="border-t border-[#292929]">
              {FRICTION_POINTS.map((point) => {
                const isSelected = point.id === activePoint.id;
                return (
                  <button
                    key={point.id}
                    type="button"
                    onClick={() => setSelectedId(point.id)}
                    className={`group flex min-h-[58px] w-full items-center justify-between gap-4 border-b border-[#292929] px-3 py-4 text-left transition-colors duration-200 ${
                      isSelected ? 'bg-[#151515]' : 'hover:bg-[#151515]/50'
                    }`}
                  >
                    <div className="flex items-baseline gap-4 min-w-0">
                      <span
                        className={`font-mono text-[12px] tabular-nums shrink-0 ${
                          isSelected ? 'text-[#EF4937]' : 'text-[#737373]'
                        }`}
                      >
                        {point.index}
                      </span>
                      <span
                        className={`text-[15px] font-medium truncate ${
                          isSelected ? 'text-[#F5F5F5]' : 'text-[#A5A5A5] group-hover:text-[#F5F5F5]'
                        }`}
                      >
                        {point.title}
                      </span>
                    </div>
                    <ArrowRight
                      className={`h-4 w-4 shrink-0 transition-transform duration-200 ${
                        isSelected
                          ? 'translate-x-0 text-[#EF4937]'
                          : '-translate-x-1 text-[#525252] group-hover:translate-x-0 group-hover:text-[#A5A5A5]'
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right column: architectural business scenario diagram */}
          <div className="flex flex-col justify-between border border-[#292929] bg-[#151515] p-6 md:p-10 lg:col-span-7">
            <div>
              <div className="flex flex-wrap items-baseline justify-between gap-3 border-b border-[#292929] pb-5">
                <div>
                  <span className="font-mono text-[12px] text-[#EF4937] tabular-nums">
                    Scenario {activePoint.index}
                  </span>
                  <h3 className="mt-1 font-serif text-[28px] font-medium leading-tight text-[#F5F5F5] md:text-[32px]">
                    {activePoint.title}
                  </h3>
                </div>
                <span className="text-[12px] tracking-[0.04em] text-[#A5A5A5]">
                  {mode === 'fragmented'
                    ? 'Illustrative manual handoff'
                    : 'Illustrative connected handoff'}
                </span>
              </div>

              {/* Dynamic systems path visual */}
              <div className="mt-8 py-4">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 md:gap-4">
                  {activePoint.systemsInvolved.slice(0, 3).map((sys, idx) => (
                    <div key={sys} className="relative flex flex-col">
                      <div
                        className={`flex h-full flex-col justify-between border p-5 transition-colors duration-300 ${
                          mode === 'fragmented'
                            ? 'border-[#3a3a3a] bg-[#0B0B0B]'
                            : 'border-[#F5F5F5]/40 bg-[#0B0B0B]'
                        }`}
                      >
                        <span className="font-mono text-[11px] text-[#737373] tabular-nums">
                          Tool 0{idx + 1}
                        </span>
                        <span className="mt-4 text-[15px] font-semibold text-[#F5F5F5]">
                          {sys}
                        </span>
                        <span
                          className={`mt-2 text-[12px] ${
                            mode === 'fragmented' ? 'text-[#EF4937]' : 'text-[#A5A5A5]'
                          }`}
                        >
                          {mode === 'fragmented'
                            ? idx === 0
                              ? 'Inbound silo'
                              : idx === 1
                              ? 'Manual re-entry'
                              : 'Delayed update'
                            : idx === 0
                            ? 'Captured once'
                            : idx === 1
                            ? 'Structured context'
                            : 'Synced record'}
                        </span>
                      </div>

                      {/* Flow line on wider screens */}
                      {idx < 2 && (
                        <div
                          className="hidden sm:flex items-center justify-center my-0 absolute -right-3 top-1/2 -translate-y-1/2 z-10 w-4"
                          aria-hidden="true"
                        >
                          {mode === 'fragmented' ? (
                            <span className="text-[12px] font-mono text-[#EF4937]">×</span>
                          ) : (
                            <span className="h-px w-full bg-[#F5F5F5]" />
                          )}
                        </div>
                      )}
                    </div>
                  ))}
                </div>

                {/* Animated connector bar */}
                <div className="relative mt-6 h-px w-full overflow-hidden bg-[#292929]" aria-hidden="true">
                  {mode === 'connected' ? (
                    <div className="animate-signal-travel h-px w-1/3 bg-[#EF4937]" />
                  ) : (
                    <div className="h-px w-full bg-gradient-to-r from-[#EF4937]/40 via-transparent to-[#EF4937]/40" />
                  )}
                </div>
              </div>

              {/* Description of friction vs connected workflow */}
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                    {mode === 'fragmented' ? 'Where information fragments' : 'How the workflow connects'}
                  </p>
                  <p className="mt-2 max-w-2xl text-[16px] leading-[1.65] text-[#F5F5F5]">
                    {mode === 'fragmented'
                      ? activePoint.manualPath
                      : activePoint.connectedOutcome}
                  </p>
                </div>

                <div className="border-t border-[#292929] pt-5">
                  <p className="text-[14px] leading-[1.6] text-[#A5A5A5]">
                    {mode === 'fragmented'
                      ? activePoint.symptom
                      : 'Human team members remain responsible for final decisions, nuance, and exceptions.'}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex items-center justify-between border-t border-[#292929] pt-5">
              <span className="text-[12px] text-[#A5A5A5]">
                Illustrative scenario — no fabricated metrics.
              </span>
              <a
                href="#transformation"
                className="inline-flex items-center gap-2 text-[13px] font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:text-[#EF4937]"
              >
                <span>See the orchestration</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
