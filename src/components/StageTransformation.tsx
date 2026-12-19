import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  RotateCcw,
  ShieldCheck,
} from 'lucide-react';
import { ORCHESTRATION_STAGES } from '../data/orvaneData';
import {
  type ApprovalDecision,
  applyApprovalDecision,
  getConnectorStatus,
  stepOrchestrationStage,
} from '../utils/orchestration';

export function StageTransformation() {
  const [activeStageIndex, setActiveStageIndex] = useState(0);
  const [approvalDecision, setApprovalDecision] = useState<ApprovalDecision>('pending');

  const total = ORCHESTRATION_STAGES.length;
  const activeStage = ORCHESTRATION_STAGES[activeStageIndex];

  const handleStep = (delta: number) => {
    const next = stepOrchestrationStage(
      { activeStageIndex, approvalDecision },
      delta,
      total
    );
    setActiveStageIndex(next.activeStageIndex);
  };

  const handleDecision = (decision: ApprovalDecision) => {
    const next = applyApprovalDecision(
      { activeStageIndex, approvalDecision },
      decision,
      total
    );
    setActiveStageIndex(next.activeStageIndex);
    setApprovalDecision(next.approvalDecision);
  };

  const handleReset = () => {
    setActiveStageIndex(0);
    setApprovalDecision('pending');
  };

  return (
    <section
      id="transformation"
      aria-labelledby="transformation-heading"
      className="border-t border-[#292929] bg-[#050505] py-20 md:py-24"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Heading + explicit illustrative disclosure */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-4xl">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
              Stage 03 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> The Transformation
            </p>
            <h2
              id="transformation-heading"
              className="mt-3 font-serif text-[clamp(2rem,3.8vw,3.35rem)] font-medium leading-[1.08] text-[#F5F5F5]"
            >
              How intelligent orchestration moves work from arrival to completion.
            </h2>
          </div>

          <p className="max-w-xs text-[13px] leading-[1.6] text-[#A5A5A5] lg:text-right">
            Illustrative workflow demonstration showing architecture and human oversight — not a claim of an existing client deployment.
          </p>
        </div>

        {/* Interactive 6-stage horizontal orchestration diagram */}
        <div className="mt-10 border border-[#292929] bg-[#0B0B0B] p-5 md:p-7">
          <div
            role="tablist"
            aria-label="Orchestration workflow stages"
            className="grid grid-cols-1 gap-3 md:grid-cols-6 md:gap-0"
          >
            {ORCHESTRATION_STAGES.map((stage, idx) => {
              const isSelected = idx === activeStageIndex;
              const isCompleted = idx < activeStageIndex && !(idx === 4 && approvalDecision === 'pending');
              const connectorStatus = idx < total - 1
                ? getConnectorStatus(idx, activeStageIndex, approvalDecision)
                : 'idle';

              return (
                <div key={stage.id} className="relative flex flex-col md:pr-4 last:md:pr-0">
                  <button
                    type="button"
                    role="tab"
                    id={`tab-${stage.id}`}
                    aria-selected={isSelected}
                    aria-controls={`panel-${stage.id}`}
                    onClick={() => setActiveStageIndex(idx)}
                    className={`group flex min-h-[118px] w-full flex-col justify-between border p-4 text-left transition-colors duration-200 ${
                      isSelected
                        ? 'border-[#EF4937] bg-[#151515]'
                        : isCompleted
                        ? 'border-[#525252] bg-[#0B0B0B] hover:border-[#A5A5A5]'
                        : 'border-[#292929] bg-[#0B0B0B] hover:border-[#525252]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`font-mono text-[11px] tabular-nums ${
                          isSelected
                            ? 'text-[#EF4937]'
                            : isCompleted
                            ? 'text-[#F5F5F5]'
                            : 'text-[#737373]'
                        }`}
                      >
                        {stage.index}
                      </span>
                      {stage.requiresApproval && (
                        <ShieldCheck
                          className={`h-3.5 w-3.5 ${
                            approvalDecision === 'approved'
                              ? 'text-[#F5F5F5]'
                              : 'text-[#EF4937]'
                          }`}
                          aria-hidden="true"
                        />
                      )}
                      {isCompleted && !stage.requiresApproval && (
                        <Check className="h-3.5 w-3.5 text-[#A5A5A5]" aria-hidden="true" />
                      )}
                    </div>

                    <div className="mt-4">
                      <p className="text-[14px] font-semibold leading-snug text-[#F5F5F5]">
                        {stage.shortTitle}
                      </p>
                      <p className="mt-1 text-[12px] text-[#A5A5A5]">
                        {stage.category}
                      </p>
                    </div>
                  </button>

                  {/* Animated desktop connector between stages */}
                  {idx < total - 1 && (
                    <div
                      className="hidden md:flex absolute top-1/2 right-0 -translate-y-1/2 w-4 items-center"
                      aria-hidden="true"
                    >
                      <svg viewBox="0 0 24 8" className="w-full h-2 overflow-visible">
                        <line
                          x1="0"
                          y1="4"
                          x2="24"
                          y2="4"
                          stroke={
                            connectorStatus === 'complete'
                              ? '#F5F5F5'
                              : connectorStatus === 'active'
                              ? '#EF4937'
                              : connectorStatus === 'blocked'
                              ? '#EF4937'
                              : '#292929'
                          }
                          strokeWidth="1.5"
                          strokeDasharray={connectorStatus === 'blocked' ? '3 3' : undefined}
                          className={connectorStatus === 'active' ? 'animate-flow-dash' : undefined}
                        />
                      </svg>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Active stage deep-dive inspector */}
          <div
            id={`panel-${activeStage.id}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeStage.id}`}
            className="mt-8 grid grid-cols-1 gap-8 border-t border-[#292929] pt-8 lg:grid-cols-12"
          >
            {/* Explanation & human role */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[12px] text-[#EF4937] tabular-nums">
                Stage {activeStage.index} of 0{total} <span aria-hidden="true" className="mx-2 text-[#525252]">·</span> {activeStage.category}
              </p>
              <h3 className="mt-2 font-serif text-[30px] font-medium leading-tight text-[#F5F5F5] md:text-[34px]">
                {activeStage.label}
              </h3>
              <p className="mt-4 text-[15px] leading-[1.7] text-[#D4D4D4]">
                {activeStage.summary}
              </p>

              <ul className="mt-6 space-y-2.5 border-t border-[#292929] pt-5">
                {activeStage.operations.map((op) => (
                  <li key={op} className="flex items-start gap-3 text-[14px] text-[#F5F5F5]">
                    <span className="mt-2 h-1 w-1 shrink-0 bg-[#EF4937]" aria-hidden="true" />
                    <span>{op}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-[#292929] pt-4">
                <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                  Human oversight
                </p>
                <p className="mt-1 text-[14px] leading-[1.6] text-[#F5F5F5]">
                  {activeStage.humanRole}
                </p>
              </div>
            </div>

            {/* Live data transformation payload + approval gate controls */}
            <div className="flex flex-col justify-between gap-6 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div className="border border-[#292929] bg-[#151515] p-5">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                    Stage input
                  </p>
                  <p className="mt-3 font-mono text-[13px] leading-[1.65] text-[#D4D4D4]">
                    {activeStage.sampleInput}
                  </p>
                </div>

                <div className="border border-[#292929] bg-[#151515] p-5">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#EF4937]">
                    Stage output
                  </p>
                  <p className="mt-3 font-mono text-[13px] leading-[1.65] text-[#F5F5F5]">
                    {activeStage.sampleOutput}
                  </p>
                </div>
              </div>

              {/* Explicit interactive Human Approval Gate panel */}
              <div className="border border-[#292929] bg-[#151515] p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <p className="text-[13px] font-semibold text-[#F5F5F5]">
                      Approval gate status:{' '}
                      <span className={approvalDecision === 'approved' ? 'text-[#F5F5F5]' : 'text-[#EF4937]'}>
                        {approvalDecision === 'pending'
                          ? 'Awaiting human review'
                          : approvalDecision === 'approved'
                          ? 'Approved — ready to complete'
                          : 'Returned for revision'}
                      </span>
                    </p>
                    <p className="mt-1 text-[12px] text-[#A5A5A5]">
                      Test how the workflow pauses for judgement before executing external actions.
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDecision('approved')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 bg-[#EF4937] px-4 py-2 text-[12px] font-semibold text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d83c2b]"
                    >
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>Approve Route</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDecision('revision')}
                      className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#3a3a3a] bg-[#0B0B0B] px-4 py-2 text-[12px] font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F5F5]"
                    >
                      <span>Request Revision</span>
                    </button>
                  </div>
                </div>
              </div>

              {/* Navigation controls for stepping through workflow */}
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#292929] pt-4">
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex min-h-[40px] items-center gap-2 text-[12px] font-medium text-[#A5A5A5] transition-colors hover:text-[#F5F5F5]"
                >
                  <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Reset flow</span>
                </button>

                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleStep(-1)}
                    disabled={activeStageIndex === 0}
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#292929] px-4 py-2 text-[12px] font-medium text-[#F5F5F5] transition-colors hover:border-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Previous</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => handleStep(1)}
                    disabled={activeStageIndex === total - 1}
                    className="inline-flex min-h-[40px] items-center gap-1.5 border border-[#292929] bg-[#F5F5F5] px-4 py-2 text-[12px] font-semibold text-[#0B0B0B] transition-colors hover:bg-[#EF4937] hover:border-[#EF4937] hover:text-[#F5F5F5] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <span>Next Stage</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
