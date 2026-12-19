import { useEffect, useState, type FormEvent } from 'react';
import { ArrowUpRight, Check, Copy, ExternalLink, Mail } from 'lucide-react';
import {
  BRAND_CONTACT,
  IMPROVEMENT_AREAS,
  NAV_ITEMS,
  VISUAL_ASSETS,
} from '../data/orvaneData';
import {
  type EnquiryErrors,
  type EnquiryInput,
  buildEnquiryMailto,
  formatEnquiryBrief,
  hasValidationErrors,
  validateEnquiry,
} from '../utils/enquiry';
import { OrvaneMark } from './OrvaneMark';

const DRAFT_STORAGE_KEY = 'orvane_enquiry_draft_v1';

const EMPTY_FORM: EnquiryInput = {
  name: '',
  email: '',
  company: '',
  website: '',
  improvementArea: IMPROVEMENT_AREAS[0],
  processDescription: '',
};

export function StageEnding() {
  const [form, setForm] = useState<EnquiryInput>(EMPTY_FORM);
  const [errors, setErrors] = useState<EnquiryErrors>({});
  const [preparedMailto, setPreparedMailto] = useState<string | null>(null);
  const [preparedBrief, setPreparedBrief] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Restore saved draft gently from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(DRAFT_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as Partial<EnquiryInput>;
        setForm((prev) => ({
          ...prev,
          ...parsed,
          improvementArea: parsed.improvementArea || prev.improvementArea,
        }));
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(DRAFT_STORAGE_KEY, JSON.stringify(form));
    } catch {
      // Ignore storage access errors
    }
  }, [form]);

  const handleChange = (field: keyof EnquiryInput, value: string) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[field];
        return next;
      });
    }
    if (preparedMailto) {
      setPreparedMailto(null);
      setPreparedBrief(null);
      setCopied(false);
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const nextErrors = validateEnquiry(form);
    setErrors(nextErrors);

    if (hasValidationErrors(nextErrors)) {
      return;
    }

    const brief = formatEnquiryBrief(form);
    const mailto = buildEnquiryMailto(BRAND_CONTACT.email, form);
    setPreparedBrief(brief);
    setPreparedMailto(mailto);
    setCopied(false);
  };

  const handleCopyBrief = async () => {
    if (!preparedBrief) return;
    try {
      await navigator.clipboard.writeText(preparedBrief);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  const handleEditAgain = () => {
    setPreparedMailto(null);
    setPreparedBrief(null);
    setCopied(false);
  };

  return (
    <>
      <section
        id="contact"
        aria-labelledby="ending-heading"
        className="relative overflow-hidden border-t border-[#292929] bg-[#050505] py-24 md:py-32"
      >
        {/* Subtle converging architectural V-horizon backdrop */}
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <img
            src={VISUAL_ASSETS.endingConvergence}
            alt="Symmetrical dark architectural ridges converging into a central V-shaped apex with subtle vermilion edge light."
            loading="lazy"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover object-top opacity-42"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#050505]/90 via-[#050505]/65 to-[#050505]" />
        </div>

        <div className="relative z-10 mx-auto max-w-[1380px] px-6 md:px-10">
          {/* Converging V-motif closing statement */}
          <div className="mx-auto max-w-3xl text-center">
            <div className="mx-auto mb-8 flex w-fit items-center justify-center">
              <OrvaneMark alt="ORVANE emblem" className="h-16 w-16 md:h-[72px] md:w-[72px]" />
            </div>

            <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
              Stage 07 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> Start a Conversation
            </p>
            <h2
              id="ending-heading"
              className="mt-4 font-serif text-[clamp(2.2rem,4.6vw,4rem)] font-medium leading-[1.08] text-[#F5F5F5]"
            >
              What is your business spending time on that it shouldn’t have to?
            </h2>
            <p className="mx-auto mt-6 max-w-xl text-[16px] leading-[1.7] text-[#D4D4D4]">
              Tell us about a repetitive task, disconnected system or information
              bottleneck. Let’s explore what can be improved.
            </p>
          </div>

          {/* Enquiry Form + Direct Verified Destination */}
          <div className="mx-auto mt-14 grid max-w-5xl grid-cols-1 gap-10 border border-[#292929] bg-[#0B0B0B]/95 p-6 backdrop-blur-sm md:p-10 lg:grid-cols-12">
            {/* Direct verified contact info */}
            <div className="flex flex-col justify-between gap-8 lg:col-span-4 lg:border-r lg:border-[#292929] lg:pr-8">
              <div className="space-y-6">
                <div>
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                    Direct enquiry destination
                  </p>
                  <a
                    href={`mailto:${BRAND_CONTACT.email}`}
                    className="mt-2 inline-flex items-center gap-2 text-[15px] font-medium text-[#F5F5F5] break-all transition-colors hover:text-[#EF4937]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#EF4937]" aria-hidden="true" />
                    <span>{BRAND_CONTACT.email}</span>
                  </a>
                  <p className="mt-2 text-[13px] leading-[1.6] text-[#A5A5A5]">
                    Reviewed directly by founder {BRAND_CONTACT.founderName}.
                  </p>
                </div>

                <div className="border-t border-[#292929] pt-5">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                    LinkedIn
                  </p>
                  <a
                    href={BRAND_CONTACT.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center gap-2 text-[14px] font-medium text-[#F5F5F5] transition-colors hover:text-[#EF4937]"
                  >
                    <span>Connect with {BRAND_CONTACT.founderName}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>

                <div className="border-t border-[#292929] pt-5">
                  <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                    Markets served
                  </p>
                  <p className="mt-1 text-[14px] text-[#D4D4D4]">
                    {BRAND_CONTACT.markets}
                  </p>
                </div>
              </div>

              <p className="text-[12px] leading-[1.6] text-[#A5A5A5]">
                No automated email relay claims false delivery. Submitting this form
                validates your brief and prepares a verified email draft addressed to{' '}
                <span className="text-[#F5F5F5]">{BRAND_CONTACT.email}</span>.
              </p>
            </div>

            {/* Functional Form / Verified Handoff Panel */}
            <div className="lg:col-span-8">
              {preparedMailto && preparedBrief ? (
                <div className="flex h-full flex-col justify-between gap-6">
                  <div>
                    <p className="font-mono text-[12px] text-[#EF4937]">
                      Enquiry draft ready — awaiting send in your email client
                    </p>
                    <h3 className="mt-2 font-serif text-[28px] font-medium text-[#F5F5F5]">
                      Your brief is prepared for {BRAND_CONTACT.founderName}.
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.65] text-[#D4D4D4]">
                      Because this site does not route messages through a third-party
                      mail relay, nothing has been transmitted automatically. Open your
                      email client below to send the pre-addressed draft, or copy the
                      summary directly.
                    </p>

                    <pre className="mt-5 max-h-60 overflow-y-auto whitespace-pre-wrap border border-[#292929] bg-[#151515] p-4 font-mono text-[12px] leading-[1.65] text-[#F5F5F5]">
                      {preparedBrief}
                    </pre>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 border-t border-[#292929] pt-5">
                    <a
                      href={preparedMailto}
                      className="inline-flex min-h-[48px] items-center gap-2 bg-[#EF4937] px-6 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d83c2b]"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      <span>Open Email Client</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleCopyBrief}
                      className="inline-flex min-h-[48px] items-center gap-2 border border-[#3a3a3a] bg-[#151515] px-5 py-3 text-[13px] font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F5F5]"
                    >
                      {copied ? (
                        <>
                          <Check className="h-4 w-4 text-[#EF4937]" aria-hidden="true" />
                          <span>Brief Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4" aria-hidden="true" />
                          <span>Copy Enquiry Brief</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={handleEditAgain}
                      className="inline-flex min-h-[44px] items-center px-3 py-2 text-[12px] font-medium text-[#A5A5A5] transition-colors hover:text-[#F5F5F5]"
                    >
                      Edit details
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-name"
                        className="block text-[12px] font-medium text-[#D4D4D4]"
                      >
                        Name <span className="text-[#EF4937]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        autoComplete="name"
                        required
                        value={form.name}
                        onChange={(e) => handleChange('name', e.target.value)}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'err-name' : undefined}
                        placeholder="Your full name"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#151515] px-4 py-2.5 text-[14px] text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#EF4937] focus:outline-none ${
                          errors.name ? 'border-[#EF4937]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.name && (
                        <p id="err-name" className="mt-1.5 text-[12px] text-[#EF4937]">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-email"
                        className="block text-[12px] font-medium text-[#D4D4D4]"
                      >
                        Business email <span className="text-[#EF4937]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        value={form.email}
                        onChange={(e) => handleChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'err-email' : undefined}
                        placeholder="you@company.com"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#151515] px-4 py-2.5 text-[14px] text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#EF4937] focus:outline-none ${
                          errors.email ? 'border-[#EF4937]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.email && (
                        <p id="err-email" className="mt-1.5 text-[12px] text-[#EF4937]">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="enquiry-company"
                        className="block text-[12px] font-medium text-[#D4D4D4]"
                      >
                        Company name <span className="text-[#EF4937]">*</span>
                      </label>
                      <input
                        id="enquiry-company"
                        name="company"
                        type="text"
                        autoComplete="organization"
                        required
                        value={form.company}
                        onChange={(e) => handleChange('company', e.target.value)}
                        aria-invalid={Boolean(errors.company)}
                        aria-describedby={errors.company ? 'err-company' : undefined}
                        placeholder="Company or firm name"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#151515] px-4 py-2.5 text-[14px] text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#EF4937] focus:outline-none ${
                          errors.company ? 'border-[#EF4937]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.company && (
                        <p id="err-company" className="mt-1.5 text-[12px] text-[#EF4937]">
                          {errors.company}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="enquiry-website"
                        className="block text-[12px] font-medium text-[#D4D4D4]"
                      >
                        Website <span className="text-[#737373]">(optional)</span>
                      </label>
                      <input
                        id="enquiry-website"
                        name="website"
                        type="text"
                        inputMode="url"
                        value={form.website}
                        onChange={(e) => handleChange('website', e.target.value)}
                        aria-invalid={Boolean(errors.website)}
                        aria-describedby={errors.website ? 'err-website' : undefined}
                        placeholder="company.com"
                        className={`mt-2 block min-h-[46px] w-full border bg-[#151515] px-4 py-2.5 text-[14px] text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#EF4937] focus:outline-none ${
                          errors.website ? 'border-[#EF4937]' : 'border-[#292929]'
                        }`}
                      />
                      {errors.website && (
                        <p id="err-website" className="mt-1.5 text-[12px] text-[#EF4937]">
                          {errors.website}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-area"
                      className="block text-[12px] font-medium text-[#D4D4D4]"
                    >
                      What would you like to improve? <span className="text-[#EF4937]">*</span>
                    </label>
                    <select
                      id="enquiry-area"
                      name="improvementArea"
                      value={form.improvementArea}
                      onChange={(e) => handleChange('improvementArea', e.target.value)}
                      className="mt-2 block min-h-[46px] w-full border border-[#292929] bg-[#151515] px-4 py-2.5 text-[14px] text-[#F5F5F5] focus:border-[#EF4937] focus:outline-none"
                    >
                      {IMPROVEMENT_AREAS.map((area) => (
                        <option key={area} value={area} className="bg-[#151515] text-[#F5F5F5]">
                          {area}
                        </option>
                      ))}
                    </select>
                    {errors.improvementArea && (
                      <p className="mt-1.5 text-[12px] text-[#EF4937]">
                        {errors.improvementArea}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="enquiry-process"
                      className="block text-[12px] font-medium text-[#D4D4D4]"
                    >
                      Description of the current business process{' '}
                      <span className="text-[#EF4937]">*</span>
                    </label>
                    <textarea
                      id="enquiry-process"
                      name="processDescription"
                      rows={4}
                      required
                      value={form.processDescription}
                      onChange={(e) => handleChange('processDescription', e.target.value)}
                      aria-invalid={Boolean(errors.processDescription)}
                      aria-describedby={errors.processDescription ? 'err-process' : undefined}
                      placeholder="Describe the repetitive workflow, the tools currently involved, and where time or information gets stuck."
                      className={`mt-2 block w-full resize-y border bg-[#151515] px-4 py-3 text-[14px] leading-[1.6] text-[#F5F5F5] placeholder:text-[#666666] focus:border-[#EF4937] focus:outline-none ${
                        errors.processDescription ? 'border-[#EF4937]' : 'border-[#292929]'
                      }`}
                    />
                    {errors.processDescription && (
                      <p id="err-process" className="mt-1.5 text-[12px] text-[#EF4937]">
                        {errors.processDescription}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <button
                      type="submit"
                      className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#EF4937] px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d83c2b]"
                    >
                      <span>Start a Conversation</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </button>
                    <span className="text-[12px] text-[#A5A5A5]">
                      Prepares a verified draft to {BRAND_CONTACT.email}
                    </span>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Quiet Editorial Footer */}
      <footer className="border-t border-[#292929] bg-[#050505] py-12 md:py-16">
        <div className="mx-auto max-w-[1380px] px-6 md:px-10">
          <div className="flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="flex items-center gap-3.5">
                <OrvaneMark alt="ORVANE emblem" className="h-9 w-9 md:h-10 md:w-10" />
                <div className="flex flex-col">
                  <span className="font-serif text-[28px] font-medium leading-none tracking-[-0.02em] text-[#F5F5F5]">
                    orvane
                  </span>
                  <span className="mt-1 font-sans text-[10px] tracking-[0.2em] text-[#A5A5A5] uppercase">
                    AI Orchestration for Business
                  </span>
                </div>
              </div>
              <p className="mt-3 text-[13px] text-[#A5A5A5]">
                Intelligence, Engineered. <span aria-hidden="true" className="mx-2 text-[#525252]">·</span> Founder-led AI Workflow &amp; Business Intelligence Consultancy.
              </p>
            </div>

            <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-x-7 gap-y-3 text-[13px] text-[#A5A5A5]">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.id}
                  href={item.href}
                  className="whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
                >
                  {item.label}
                </a>
              ))}
              <a
                href={BRAND_CONTACT.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
              >
                <span>LinkedIn</span>
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </a>
            </nav>
          </div>

          <div className="mt-10 flex flex-col gap-2 border-t border-[#292929] pt-6 text-[12px] text-[#737373] sm:flex-row sm:items-center sm:justify-between">
            <p>© {new Date().getFullYear()} ORVANE. All rights reserved.</p>
            <p>{BRAND_CONTACT.email}</p>
          </div>
        </div>
      </footer>
    </>
  );
}
