interface CapabilityVisualProps {
  capabilityId: string;
}

/**
 * Four distinct architectural system visualizations sharing ORVANE's visual language.
 * Uses crisp hairline SVG diagrams and compositor-only animations (stroke-dashoffset / opacity).
 */
export function CapabilityVisual({ capabilityId }: CapabilityVisualProps) {
  if (capabilityId === 'workflow-automation') {
    return (
      <div className="relative flex h-full min-h-[280px] flex-col justify-between border border-[#292929] bg-[#0B0B0B] p-6 md:p-8">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
          <span>Connected Application Flow</span>
          <span className="text-[#A5A5A5]">Trigger → Route → Record</span>
        </div>

        <svg
          viewBox="0 0 560 200"
          className="my-4 w-full h-auto"
          role="img"
          aria-label="Diagram showing information flowing automatically from Inbound Form through Trigger Router to CRM, Task Board, and Client Notification."
        >
          {/* Base architectural tracks */}
          <path d="M 110 100 L 210 100" stroke="#292929" strokeWidth="1.5" fill="none" />
          <path d="M 330 100 C 375 100 375 40 420 40" stroke="#292929" strokeWidth="1.5" fill="none" />
          <path d="M 330 100 L 420 100" stroke="#292929" strokeWidth="1.5" fill="none" />
          <path d="M 330 100 C 375 100 375 160 420 160" stroke="#292929" strokeWidth="1.5" fill="none" />

          {/* Animated active paths */}
          <path d="M 110 100 L 210 100" stroke="#EF4937" strokeWidth="1.5" fill="none" className="animate-flow-dash" />
          <path d="M 330 100 C 375 100 375 40 420 40" stroke="#F5F5F5" strokeWidth="1.2" fill="none" className="animate-flow-dash" />
          <path d="M 330 100 L 420 100" stroke="#EF4937" strokeWidth="1.2" fill="none" className="animate-flow-dash" />
          <path d="M 330 100 C 375 100 375 160 420 160" stroke="#F5F5F5" strokeWidth="1.2" fill="none" className="animate-flow-dash" />

          {/* Nodes */}
          <rect x="10" y="72" width="100" height="56" fill="#151515" stroke="#3A3A3A" />
          <text x="60" y="96" textAnchor="middle" fill="#A5A5A5" fontSize="10" fontFamily="IBM Plex Mono, monospace">SOURCE</text>
          <text x="60" y="114" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif" fontWeight="600">Enquiry</text>

          <rect x="210" y="66" width="120" height="68" fill="#151515" stroke="#EF4937" />
          <text x="270" y="94" textAnchor="middle" fill="#EF4937" fontSize="10" fontFamily="IBM Plex Mono, monospace">AUTOMATION</text>
          <text x="270" y="114" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif" fontWeight="600">Trigger Router</text>

          <rect x="420" y="16" width="130" height="48" fill="#151515" stroke="#3A3A3A" />
          <text x="485" y="44" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif" fontWeight="500">CRM Record</text>

          <rect x="420" y="76" width="130" height="48" fill="#151515" stroke="#3A3A3A" />
          <text x="485" y="104" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif" fontWeight="500">Task Workspace</text>

          <rect x="420" y="136" width="130" height="48" fill="#151515" stroke="#3A3A3A" />
          <text x="485" y="164" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif" fontWeight="500">Follow-Up Draft</text>
        </svg>

        <p className="text-[12px] text-[#A5A5A5]">
          One incoming event updates downstream business records in parallel.
        </p>
      </div>
    );
  }

  if (capabilityId === 'ai-agents') {
    return (
      <div className="relative flex h-full min-h-[280px] flex-col justify-between border border-[#292929] bg-[#0B0B0B] p-6 md:p-8">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
          <span>Bounded Assistant Workflow</span>
          <span className="text-[#A5A5A5]">Input → Context → Draft</span>
        </div>

        <div className="my-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          <div className="flex flex-col justify-between border border-[#292929] bg-[#151515] p-4">
            <span className="font-mono text-[10px] text-[#A5A5A5]">01 · Unstructured Input</span>
            <p className="mt-4 text-[13px] leading-[1.55] text-[#D4D4D4]">
              Client brief PDF, email thread, or applicant CV arrives with mixed formatting.
            </p>
          </div>
          <div className="flex flex-col justify-between border border-[#EF4937] bg-[#151515] p-4">
            <span className="font-mono text-[10px] text-[#EF4937]">02 · Assistant Processing</span>
            <ul className="mt-4 space-y-2 text-[12px] text-[#F5F5F5]">
              <li>· Extracts key requirements</li>
              <li>· Retrieves policy context</li>
              <li>· Flags missing details</li>
            </ul>
          </div>
          <div className="flex flex-col justify-between border border-[#292929] bg-[#151515] p-4">
            <span className="font-mono text-[10px] text-[#A5A5A5]">03 · Structured Action</span>
            <p className="mt-4 text-[13px] leading-[1.55] text-[#F5F5F5]">
              Produces a cited summary, category tag, and draft reply awaiting staff approval.
            </p>
          </div>
        </div>

        <div className="relative h-px w-full bg-[#292929] overflow-hidden" aria-hidden="true">
          <div className="animate-signal-travel h-px w-1/3 bg-[#EF4937]" />
        </div>

        <p className="mt-4 text-[12px] text-[#A5A5A5]">
          Assistants prepare structured first drafts while leaving final judgement with people.
        </p>
      </div>
    );
  }

  if (capabilityId === 'business-intelligence') {
    return (
      <div className="relative flex h-full min-h-[280px] flex-col justify-between border border-[#292929] bg-[#0B0B0B] p-6 md:p-8">
        <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
          <span>Consolidated Intelligence View</span>
          <span className="text-[#A5A5A5]">Sources → Model → Summary</span>
        </div>

        <svg
          viewBox="0 0 560 190"
          className="my-4 w-full h-auto"
          role="img"
          aria-label="Diagram transforming fragmented CSV, CRM, and Finance inputs into one structured intelligence summary view."
        >
          {/* Left fragmented inputs */}
          <rect x="10" y="18" width="110" height="34" fill="#151515" stroke="#292929" />
          <text x="65" y="39" textAnchor="middle" fill="#A5A5A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">Spreadsheets</text>

          <rect x="10" y="78" width="110" height="34" fill="#151515" stroke="#292929" />
          <text x="65" y="99" textAnchor="middle" fill="#A5A5A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">CRM Pipeline</text>

          <rect x="10" y="138" width="110" height="34" fill="#151515" stroke="#292929" />
          <text x="65" y="159" textAnchor="middle" fill="#A5A5A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">Billing Logs</text>

          {/* Converging hairline geometry echoing V-structure */}
          <path d="M 120 35 L 220 95" stroke="#525252" strokeWidth="1.2" fill="none" />
          <path d="M 120 95 L 220 95" stroke="#EF4937" strokeWidth="1.4" fill="none" className="animate-flow-dash" />
          <path d="M 120 155 L 220 95" stroke="#525252" strokeWidth="1.2" fill="none" />

          {/* Consolidation core */}
          <rect x="220" y="65" width="94" height="60" fill="#151515" stroke="#EF4937" />
          <text x="267" y="92" textAnchor="middle" fill="#EF4937" fontSize="10" fontFamily="IBM Plex Mono, monospace">UNIFIED</text>
          <text x="267" y="109" textAnchor="middle" fill="#F5F5F5" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">Data View</text>

          <path d="M 314 95 L 360 95" stroke="#F5F5F5" strokeWidth="1.3" fill="none" className="animate-flow-dash" />

          {/* Structured intelligence panel */}
          <rect x="360" y="20" width="190" height="150" fill="#151515" stroke="#3A3A3A" />
          <text x="378" y="44" fill="#A5A5A5" fontSize="10" fontFamily="IBM Plex Mono, monospace">DECISION BRIEF</text>
          <line x1="378" y1="54" x2="532" y2="54" stroke="#292929" />
          {/* Minimal structural bars (illustrative shape, zero invented numbers) */}
          <rect x="378" y="128" width="20" height="24" fill="#292929" />
          <rect x="406" y="110" width="20" height="42" fill="#525252" />
          <rect x="434" y="92" width="20" height="60" fill="#737373" />
          <rect x="462" y="74" width="20" height="78" fill="#F5F5F5" />
          <rect x="490" y="66" width="20" height="86" fill="#EF4937" />
          <line x1="378" y1="152" x2="532" y2="152" stroke="#3A3A3A" />
        </svg>

        <p className="text-[12px] text-[#A5A5A5]">
          Illustrative layout showing source consolidation without fabricated business figures.
        </p>
      </div>
    );
  }

  // 04. AI Integration & Orchestration
  return (
    <div className="relative flex h-full min-h-[280px] flex-col justify-between border border-[#292929] bg-[#0B0B0B] p-6 md:p-8">
      <div className="flex items-center justify-between text-[11px] font-mono text-[#737373]">
        <span>Central Orchestration Topology</span>
        <span className="text-[#A5A5A5]">Systems + AI + Review</span>
      </div>

      <svg
        viewBox="0 0 560 200"
        className="my-4 w-full h-auto"
        role="img"
        aria-label="Diagram showing multiple business tools coordinating around a central orchestration hub with human approval oversight."
      >
        {/* Radial structural lines */}
        <line x1="100" y1="45" x2="280" y2="100" stroke="#292929" strokeWidth="1.2" />
        <line x1="100" y1="155" x2="280" y2="100" stroke="#292929" strokeWidth="1.2" />
        <line x1="460" y1="45" x2="280" y2="100" stroke="#292929" strokeWidth="1.2" />
        <line x1="460" y1="155" x2="280" y2="100" stroke="#292929" strokeWidth="1.2" />

        <line x1="100" y1="45" x2="280" y2="100" stroke="#F5F5F5" strokeWidth="1.1" className="animate-flow-dash" />
        <line x1="100" y1="155" x2="280" y2="100" stroke="#EF4937" strokeWidth="1.1" className="animate-flow-dash" />
        <line x1="460" y1="45" x2="280" y2="100" stroke="#EF4937" strokeWidth="1.1" className="animate-flow-dash" />
        <line x1="460" y1="155" x2="280" y2="100" stroke="#F5F5F5" strokeWidth="1.1" className="animate-flow-dash" />

        {/* Corner tool nodes */}
        <rect x="20" y="22" width="120" height="44" fill="#151515" stroke="#3A3A3A" />
        <text x="80" y="48" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif">Email &amp; Docs</text>

        <rect x="20" y="134" width="120" height="44" fill="#151515" stroke="#3A3A3A" />
        <text x="80" y="160" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif">AI Processing</text>

        <rect x="420" y="22" width="120" height="44" fill="#151515" stroke="#3A3A3A" />
        <text x="480" y="48" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif">Business Tools</text>

        <rect x="420" y="134" width="120" height="44" fill="#151515" stroke="#3A3A3A" />
        <text x="480" y="160" textAnchor="middle" fill="#F5F5F5" fontSize="12" fontFamily="Manrope, sans-serif">Human Review</text>

        {/* Central V-inspired orchestration diamond */}
        <polygon points="280,58 342,100 280,142 218,100" fill="#151515" stroke="#EF4937" strokeWidth="1.5" />
        <text x="280" y="96" textAnchor="middle" fill="#EF4937" fontSize="9" fontFamily="IBM Plex Mono, monospace">CENTRAL</text>
        <text x="280" y="111" textAnchor="middle" fill="#F5F5F5" fontSize="11" fontFamily="Manrope, sans-serif" fontWeight="600">Orchestrator</text>
      </svg>

      <p className="text-[12px] text-[#A5A5A5]">
        Coordinated steps remain traceable, observable, and reviewable from end to end.
      </p>
    </div>
  );
}
