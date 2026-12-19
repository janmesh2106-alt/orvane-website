export interface NavItem {
  label: string;
  href: string;
  id: string;
}

export interface FrictionPoint {
  id: string;
  index: string;
  title: string;
  manualPath: string;
  systemsInvolved: string[];
  symptom: string;
  connectedOutcome: string;
}

export interface OrchestrationStage {
  id: string;
  index: string;
  label: string;
  shortTitle: string;
  category: string;
  summary: string;
  operations: string[];
  sampleInput: string;
  sampleOutput: string;
  humanRole: string;
  requiresApproval?: boolean;
}

export interface CapabilityItem {
  id: string;
  index: string;
  title: string;
  subtitle: string;
  description: string;
  includes: string[];
  businessContext: string;
  outcomeStatement: string;
}

export interface ProjectImage {
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectShowcase {
  id: string;
  index: string;
  title: string;
  category: string;
  stageLabel: string;
  liveUrl: string;
  overview: string;
  designedToDo: string;
  exploredAndBuilt: string[];
  currentStage: string;
  primaryImage: ProjectImage;
  gallery?: ProjectImage[];
  disclosure: string;
  layoutVariant: 'wide-left' | 'wide-right' | 'full-feature';
}

export interface PrincipleItem {
  index: string;
  title: string;
  description: string;
}

export interface EngagementPhase {
  index: string;
  name: string;
  summary: string;
  deliverable: string;
}

export const BRAND_CONTACT = {
  founderName: 'Janmesh Shah',
  email: 'janmesh2106@gmail.com',
  linkedin: 'https://linkedin.com/in/janmesh-shah-a47296422/',
  markets: 'India & International Businesses',
} as const;

export const VISUAL_ASSETS = {
  heroArchitecture: '/src/assets/images/hero_orvane_architecture_1797673704865.jpg',
  approachLight: '/src/assets/images/approach_architectural_light_1797673705045.jpg',
  endingConvergence: '/src/assets/images/ending_v_convergence_1797673705174.jpg',
  officialLogoMark: '/assets/aistudio/Orvane_profile_picture_c3a9fcf7.png',
  officialLogoLockup: '/assets/aistudio/Orvane_logo_on_black_5d909673.png',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'home', label: 'Home', href: '#home' },
  { id: 'capabilities', label: 'Capabilities', href: '#capabilities' },
  { id: 'work', label: 'Our Work', href: '#work' },
  { id: 'approach', label: 'Our Approach', href: '#approach' },
  { id: 'contact', label: 'Contact', href: '#contact' },
];

export const FRICTION_POINTS: FrictionPoint[] = [
  {
    id: 'enquiries',
    index: '01',
    title: 'Incoming enquiries',
    manualPath: 'Website form lands in a shared inbox; staff open each message and re-type contact details.',
    systemsInvolved: ['Web Form', 'Inbox', 'CRM'],
    symptom: 'Context stays trapped inside individual email threads.',
    connectedOutcome: 'Structured intake captures, classifies, and routes each enquiry into the CRM with draft acknowledgement.',
  },
  {
    id: 'email',
    index: '02',
    title: 'Manual email handling',
    manualPath: 'Team members read, sort, forward, and chase internal updates across long CC chains.',
    systemsInvolved: ['Email', 'Chat', 'Task Board'],
    symptom: 'Action items require constant manual checking and follow-through.',
    connectedOutcome: 'Incoming threads are parsed into categorised requests, linked to the right owner, and surfaced for review.',
  },
  {
    id: 'data-entry',
    index: '03',
    title: 'Repetitive data entry',
    manualPath: 'Invoices, briefs, CVs, and vendor notes are manually transcribed into spreadsheets or databases.',
    systemsInvolved: ['PDF / Docs', 'Spreadsheets', 'ERP'],
    symptom: 'Skilled operators spend focus hours on formatting rather than decisions.',
    connectedOutcome: 'Structured extraction populates validated fields while flagging uncertain entries for human sign-off.',
  },
  {
    id: 'copy-paste',
    index: '04',
    title: 'Copying across applications',
    manualPath: 'The same client record is updated separately in CRM, billing, project folders, and status sheets.',
    systemsInvolved: ['CRM', 'Accounting', 'Shared Drive'],
    symptom: 'Versions drift apart whenever one tool is updated before another.',
    connectedOutcome: 'A single approved change synchronises across connected applications automatically.',
  },
  {
    id: 'reporting',
    index: '05',
    title: 'Manual reporting',
    manualPath: 'Weekly summaries are assembled by exporting CSVs, cleaning columns, and rebuilding slide decks.',
    systemsInvolved: ['Spreadsheets', 'Finance', 'Slides'],
    symptom: 'Leadership waits on manual consolidation before reviewing operational patterns.',
    connectedOutcome: 'Consolidated datasets refresh summary views on schedule with traceable source figures.',
  },
  {
    id: 'disconnected',
    index: '06',
    title: 'Disconnected systems',
    manualPath: 'Critical history sits split across email, messaging apps, local folders, and specialised SaaS tools.',
    systemsInvolved: ['Inbox', 'CRM', 'Docs', 'Billing'],
    symptom: 'People become the manual integration layer between software.',
    connectedOutcome: 'Orchestrated workflows pass context cleanly from one application to the next.',
  },
  {
    id: 'admin',
    index: '07',
    title: 'Repeated administrative work',
    manualPath: 'Follow-up reminders, handoff checklists, and status confirmations are drafted from scratch every week.',
    systemsInvolved: ['Calendar', 'Email', 'Project Tools'],
    symptom: 'Consistent execution depends on memory and repetitive effort.',
    connectedOutcome: 'Routine coordination steps prepare themselves and wait for judgement where nuance matters.',
  },
];

export const ORCHESTRATION_STAGES: OrchestrationStage[] = [
  {
    id: 'incoming',
    index: '01',
    label: 'Incoming Business Task',
    shortTitle: 'Incoming Task',
    category: 'Trigger Event',
    summary:
      'A real operational event enters the business — an enquiry email, client brief, recruitment submission, or vendor document.',
    operations: ['Detect inbound event', 'Attach source metadata', 'Preserve original record'],
    sampleInput:
      'Subject: Operations audit enquiry — B2B staffing firm (3 regional desks). Attached: current intake spreadsheet outline.',
    sampleOutput:
      'Event queued with source timestamp, sender identity, attachment reference, and immutable raw archive.',
    humanRole: 'No manual inbox triage required at entry.',
  },
  {
    id: 'capture',
    index: '02',
    label: 'Input Capture',
    shortTitle: 'Input Capture',
    category: 'Ingestion & Parsing',
    summary:
      'Unstructured attachments, messages, and form fields are normalised into clean, consistent records without losing source links.',
    operations: ['Parse email body & headers', 'Extract document structure', 'Validate required fields'],
    sampleInput:
      'Raw email thread + unstructured notes describing manual CV sorting and weekly spreadsheet reporting.',
    sampleOutput:
      '{ senderType: "B2B Enquiry", region: "Multi-desk", attachments: 1, missingFields: ["timeline"] }',
    humanRole: 'Source document remains linked for direct verification.',
  },
  {
    id: 'processing',
    index: '03',
    label: 'AI Processing',
    shortTitle: 'AI Processing',
    category: 'Classification & Extraction',
    summary:
      'Language models classify intent, extract operational context, identify missing information, and draft structured next steps.',
    operations: ['Intent classification', 'Entity & requirement extraction', 'Draft contextual summary'],
    sampleInput:
      'Normalised intake record containing enquiry description and attachment text.',
    sampleOutput:
      'Classification: Workflow & Reporting Assessment · Priority: Standard · Draft reply prepared with clarifying questions on current tools.',
    humanRole: 'AI proposes structure and drafts; it does not make final commercial commitments.',
  },
  {
    id: 'tools',
    index: '04',
    label: 'Connected Business Tools',
    shortTitle: 'Connected Tools',
    category: 'Routing & Coordination',
    summary:
      'Validated information routes simultaneously across CRM, task trackers, document storage, and internal calendars.',
    operations: ['Create or update CRM record', 'Link shared workspace folder', 'Prepare review task'],
    sampleInput:
      'Structured brief, classification labels, and linked raw enquiry archive.',
    sampleOutput:
      'CRM entry drafted · Discovery task assigned to principal · Reference brief staged inside workspace folder.',
    humanRole: 'Cross-tool updates stay consistent without repetitive copy-pasting.',
  },
  {
    id: 'approval',
    index: '05',
    label: 'Human Review / Approval',
    shortTitle: 'Human Approval',
    category: 'Judgement Gate',
    summary:
      'Before anything external is sent or any sensitive record is finalised, the workflow pauses for informed human review.',
    operations: ['Review extracted summary', 'Verify draft communication', 'Approve or request revision'],
    sampleInput:
      'Prepared CRM update, identified missing timeline detail, and drafted acknowledgement message.',
    sampleOutput:
      'Decision required: Confirm routing and approve outgoing response, or return to drafting with reviewer notes.',
    humanRole: 'People retain explicit control over external messages, exceptions, and commercial judgement.',
    requiresApproval: true,
  },
  {
    id: 'completed',
    index: '06',
    label: 'Completed Business Task',
    shortTitle: 'Completed Task',
    category: 'Closed Loop',
    summary:
      'Once approved, actions execute cleanly, stakeholders are notified, and the workflow record updates for ongoing reporting.',
    operations: ['Dispatch approved communication', 'Log completion audit trail', 'Feed operational summary view'],
    sampleInput:
      'Approved response + confirmed CRM and task assignments.',
    sampleOutput:
      'Enquiry acknowledged · Follow-up scheduled · Record available inside weekly business summary.',
    humanRole: 'Team focuses on the actual client conversation instead of moving data between tabs.',
  },
];

export const CAPABILITIES: CapabilityItem[] = [
  {
    id: 'workflow-automation',
    index: '01',
    title: 'Workflow Automation',
    subtitle: 'Connected execution across the tools you already use',
    description:
      'We connect applications, triggers, and structured handoffs so repetitive administrative work moves reliably between systems without manual re-entry.',
    includes: [
      'Application integrations & webhook routing',
      'Automated intake, tagging, and task handoffs',
      'Follow-up coordination and reminder sequences',
      'Exception alerts when required data is missing',
    ],
    businessContext: 'Built for enquiries, client onboarding, document collection, and recurring internal coordination.',
    outcomeStatement: 'Less time transferring records between browser tabs; more consistency across everyday operations.',
  },
  {
    id: 'ai-agents',
    index: '02',
    title: 'AI Agents & Assistants',
    subtitle: 'Practical reasoning inside bounded operational tasks',
    description:
      'We design task-specific assistants that read unstructured inputs, retrieve relevant internal context, classify enquiries, and prepare structured outputs for your team.',
    includes: [
      'Document reading & structured extraction',
      'Enquiry classification and draft responses',
      'Internal knowledge retrieval across approved docs',
      'AI-supported research and brief preparation',
    ],
    businessContext: 'Designed with clear boundaries so assistants support staff judgement rather than acting unsupervised.',
    outcomeStatement: 'Faster preparation of first drafts, summaries, and sorted requests with human oversight built in.',
  },
  {
    id: 'business-intelligence',
    index: '03',
    title: 'Business Intelligence',
    subtitle: 'Turning scattered operational records into clear views',
    description:
      'We unify fragmented spreadsheets, CRM logs, and operational files into structured summaries and decision-support dashboards that stay grounded in source data.',
    includes: [
      'Automated data consolidation across sources',
      'Executive dashboards & structured reporting views',
      'Clear separation between raw data and calculations',
      'Repeatable business summaries and comparisons',
    ],
    businessContext: 'Useful for founders, agencies, and service businesses tired of rebuilding reports manually each week.',
    outcomeStatement: 'Clearer visibility into performance drivers, bottlenecks, and trade-offs when decisions are needed.',
  },
  {
    id: 'orchestration',
    index: '04',
    title: 'AI Integration & Orchestration',
    subtitle: 'Coordinating multi-step systems with human control',
    description:
      'When work spans multiple tools and judgement steps, we architect coordinated multi-stage workflows that combine automation, AI processing, approvals, and monitoring.',
    includes: [
      'Multi-step workflow architecture & state routing',
      'Human-in-the-loop review and approval gates',
      'Auditability linking actions back to source inputs',
      'Monitoring, handover documentation, and reliability checks',
    ],
    businessContext: 'Suited to information-heavy operations across recruitment, agencies, and B2B service firms.',
    outcomeStatement: 'Dependable end-to-end processes engineered around how your business actually operates.',
  },
];

export const PROJECTS: ProjectShowcase[] = [
  {
    id: 'ai-business-analyst',
    index: '01',
    title: 'AI Business Analyst',
    category: 'Business Intelligence / AI-Assisted Business Analysis',
    stageLabel: 'Live Working Demonstration',
    liveUrl: 'https://ai-business-analyst-1442-38238841399.asia-southeast1.run.app/',
    overview:
      'An analytical workstation designed to turn raw company filings, financial figures, and structured research notes into traceable management intelligence.',
    designedToDo:
      'Separate verified source data from calculated financial ratios and AI-generated interpretation, allowing operators and analysts to review executive briefs without losing provenance.',
    exploredAndBuilt: [
      'Multi-section workstation spanning Command Center, Research Workspace, Business Model, Financial Analysis, SWOT Engine, Competitive Matrix, Risks & Opps, and Executive Brief',
      'Explicit epistemic labelling distinguishing Source Data, Calculated metrics, and AI Interpretation',
      'Pre-loaded interactive company demonstration (Infosys Limited) with 48 tracked facts and 22 calculated formulas',
      'Structured workflow entry points for analysing new companies, uploading CSV/PDF financial notes, and generating printable executive summaries',
    ],
    currentStage: 'Independent functional prototype & live demonstration built by ORVANE founder.',
    primaryImage: {
      src: '/src/assets/images/project_ai_business_analyst.png',
      alt: 'Screenshot of the live AI Business Analyst workstation displaying the Infosys Limited demo with revenue metrics, operating margins, epistemic audit count, and core analytical workflow cards.',
      caption: 'Captured directly from the live AI Business Analyst application (Infosys Limited demo mode).',
    },
    disclosure: 'Independent founder-built demonstration — not a client deployment.',
    layoutVariant: 'wide-left',
  },
  {
    id: 'business-stimulator',
    index: '02',
    title: 'Business Stimulator',
    category: 'Business Simulation / Business Analytics',
    stageLabel: 'Live Working Demonstration',
    liveUrl: 'https://businessstimulator.netlify.app/',
    overview:
      'An interactive corporate analytics and financial scenario simulation environment covering a searchable 500-company baseline directory.',
    designedToDo:
      'Allow users to inspect company financial baselines, compare sector peers, adjust growth and operating assumptions live, and examine 24-month trajectory projections alongside balance sheet ratios.',
    exploredAndBuilt: [
      'Interactive Simulator supporting four model architectures (General Operating Company, SaaS/Subscription, E-Commerce, Services/Agency)',
      'Adjustable key drivers for revenue growth, target operating margin, and CapEx percentage with Hyper Growth, Profit / Survival, and Stress Test presets',
      'Searchable and sector-filterable company explorer paired with Overview, Financials, Peers, Financial Stress Indicator, Executive Brief, and Coverage Audit views',
      'CSV export and print-ready report workflows with clear educational learning-project labelling',
    ],
    currentStage: 'Independent interactive analytics & simulation project (also titled PulseDrive Corp Intel Lab internally).',
    primaryImage: {
      src: '/src/assets/images/project_business_stimulator_sim.png',
      alt: 'Screenshot of the live Business Stimulator interactive Simulator tab showing model architecture selector, growth and margin sliders, scenario presets, and a 24-month financial trajectory chart.',
      caption: 'Live Simulator view inside Business Stimulator (PulseDrive Corp Intel Lab).',
    },
    gallery: [
      {
        src: '/src/assets/images/project_business_stimulator_sim.png',
        alt: 'Business Stimulator Simulator tab with adjustable drivers and 24-month trajectory chart.',
        caption: 'Scenario Simulator view with adjustable assumptions and trajectory chart.',
      },
      {
        src: '/src/assets/images/project_business_stimulator.png',
        alt: 'Business Stimulator Overview tab showing Walmart Inc. financial baseline, multi-year performance chart, and key ratios table.',
        caption: 'Company Overview view displaying baseline financials, multi-year chart, and ratio summary.',
      },
    ],
    disclosure: 'Independent founder-built demonstration — not a client deployment.',
    layoutVariant: 'wide-right',
  },
  {
    id: 'kairos',
    index: '03',
    title: 'KAIROS: The Decision OS',
    category: 'Decision Intelligence',
    stageLabel: 'Live Experimental System',
    liveUrl: 'https://kairos-decision-os.onrender.com/',
    overview:
      'An experimental decision-support environment exploring how evidence claims, boundary constraints, structured deliberation, and forecast monitoring can live inside one connected system.',
    designedToDo:
      'Model complex strategic choices through a versioned lifecycle — from framing constraints and surfacing unverified assumptions to reviewing conflicts, running simulations, and tracking forecast drift over time.',
    exploredAndBuilt: [
      'Structured operational environments including Command Centre, Decision Lab, Intelligence Network, 7-Agent Council, Simulation Chamber, Dependency Engine, Execution Room, and Reality Monitor',
      'Interactive Demo Sandbox pre-loaded with strategic decision scenarios and an explicit What-Changed Attention feed highlighting stale records and assumption risks',
      'Visual decision topology graph linking decision records, evidence counts, epistemic conflicts, and conditional consensus notes',
      'Workspace ledger tracking capital outlay, horizon, risk profile, and governance status across multiple decisions',
    ],
    currentStage: 'Experimental decision-intelligence sandbox deployed live on Render (may take a short moment to wake from idle).',
    primaryImage: {
      src: '/src/assets/images/project_kairos.png',
      alt: 'Screenshot of the live KAIROS Decision OS Executive Command Centre showing active decisions, evidence claims, living intelligence network topology, what-changed attention alerts, and workspace ledger.',
      caption: 'Captured directly from the live KAIROS: The Decision OS interactive demo sandbox.',
    },
    disclosure: 'Independent experimental system built by ORVANE founder — not a client deployment.',
    layoutVariant: 'full-feature',
  },
];

export const APPROACH_PRINCIPLES: PrincipleItem[] = [
  {
    index: '01',
    title: 'Understand before automating.',
    description:
      'Automation applied to an unclear process creates faster confusion. We map how work actually moves today before choosing tools or AI models.',
  },
  {
    index: '02',
    title: 'Engineer around real workflows.',
    description:
      'We avoid forcing rigid templates onto unique businesses. Every workflow respects your existing stack, documents, exceptions, and terminology.',
  },
  {
    index: '03',
    title: 'Keep people in control.',
    description:
      'High-stakes communications, approvals, and nuanced commercial calls belong with your team. Review gates are designed into the system from day one.',
  },
  {
    index: '04',
    title: 'Build for practical business value.',
    description:
      'We prioritise durable operational clarity over novelty demos — clean integrations, clear documentation, and systems your team can genuinely operate.',
  },
];

export const ENGAGEMENT_PHASES: EngagementPhase[] = [
  {
    index: '01',
    name: 'Discovery',
    summary: 'Understand the business problem, current tools, manual friction points, and where human judgement belongs.',
    deliverable: 'Process walkthrough & opportunity map',
  },
  {
    index: '02',
    name: 'Scope',
    summary: 'Determine required integrations, data boundaries, AI processing tasks, exception handling, and oversight gates.',
    deliverable: 'Technical & operational scope brief',
  },
  {
    index: '03',
    name: 'Proposal',
    summary: 'Present clear deliverables, implementation sequence, responsibilities, timeline, and custom-scoped pricing.',
    deliverable: 'Written proposal before build begins',
  },
  {
    index: '04',
    name: 'Implementation',
    summary: 'Build, connect, test with real operational examples, and validate accuracy alongside your team.',
    deliverable: 'Tested, validated workflow system',
  },
  {
    index: '05',
    name: 'Handover',
    summary: 'Complete agreed deployment, plain-language documentation, walkthrough training, and optional ongoing support.',
    deliverable: 'Documentation, training & support options',
  },
];

export const IMPROVEMENT_AREAS = [
  'Workflow Automation',
  'AI Agents & Assistants',
  'Business Intelligence & Reporting',
  'AI Integration & Orchestration',
  'Exploratory Process Review',
] as const;
