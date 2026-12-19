import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { VISUAL_ASSETS } from '../data/orvaneData';
import { OrvaneMark } from './OrvaneMark';

export function StageArrival() {
  return (
    <section
      id="home"
      aria-label="Arrival"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#0B0B0B] pt-24 pb-10 md:pt-28 md:pb-12"
    >
      {/* Monumental dark architectural background with measured contrast scrim */}
      <div className="pointer-events-none absolute inset-0 bg-[#050505]">
        <img
          src={VISUAL_ASSETS.heroArchitecture}
          alt="Monolithic dark brutalist concrete walls converging in a sharp V-shaped architectural composition with restrained vermilion rim lighting."
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover object-[56%_45%] opacity-85"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-[#0B0B0B] via-[#0B0B0B]/35 to-[#050505]/60"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-r from-[#050505]/88 via-[#0B0B0B]/48 to-transparent"
          aria-hidden="true"
        />
      </div>

      {/* Main focal statement */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-1 flex-col justify-center px-6 py-12 md:px-10 md:py-16">
        <div className="max-w-4xl">
          {/* Official ORVANE brand emblem + matching serif wordmark */}
          <div className="mb-8 flex items-center gap-4 md:mb-10 md:gap-5">
            <OrvaneMark
              alt="ORVANE emblem"
              className="h-12 w-12 md:h-14 md:w-14"
            />
            <div className="flex flex-col">
              <span className="font-serif text-[34px] font-medium leading-[0.95] tracking-[-0.02em] text-[#F5F5F5] md:text-[42px]">
                orvane
              </span>
              <span className="mt-1.5 font-sans text-[11px] font-medium tracking-[0.22em] text-[#A5A5A5] uppercase">
                AI Orchestration for Business
              </span>
            </div>
          </div>

          {/* Primary editorial headline */}
          <h1 className="animate-reveal font-serif text-[clamp(2.85rem,6.2vw,5.4rem)] font-medium leading-[1.03] tracking-[-0.015em] text-[#F5F5F5]">
            We automate your
            <br />
            busywork with <span className="italic text-[#EF4937]">AI.</span>
          </h1>

          {/* Supporting statement */}
          <p className="mt-6 max-w-2xl text-[16px] leading-[1.7] text-[#D4D4D4] md:mt-8 md:text-[18px]">
            ORVANE designs intelligent workflows that connect your business tools,
            reduce repetitive work and help your people focus on what matters.
          </p>

          {/* Actions — single dominant primary CTA + restrained secondary link */}
          <div className="mt-10 flex flex-wrap items-center gap-5 md:mt-12">
            <a
              href="#contact"
              className="inline-flex min-h-[48px] items-center gap-2.5 bg-[#EF4937] px-7 py-3.5 text-[13px] font-semibold tracking-[0.06em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:bg-[#d83c2b]"
            >
              <span>Let’s Talk Business</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#work"
              className="inline-flex min-h-[48px] items-center gap-2 border border-[#3a3a3a] bg-[#0B0B0B]/70 px-6 py-3.5 text-[13px] font-medium tracking-[0.05em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors duration-200 hover:border-[#F5F5F5]"
            >
              <span>Explore Our Work</span>
            </a>
          </div>
        </div>
      </div>

      {/* Bottom stage bar: unboxed metadata + scroll progression cue */}
      <div className="relative z-10 mx-auto flex w-full max-w-[1380px] flex-col gap-4 border-t border-[#292929]/80 px-6 pt-5 md:flex-row md:items-center md:justify-between md:px-10">
        <p className="text-[12px] tracking-[0.03em] text-[#A5A5A5]">
          Founder-led practice <span aria-hidden="true" className="mx-2 text-[#525252]">·</span> India &amp; International <span aria-hidden="true" className="mx-2 text-[#525252]">·</span> Intelligence, Engineered.
        </p>
        <a
          href="#problem"
          className="inline-flex items-center gap-2 text-[12px] font-medium tracking-[0.05em] text-[#A5A5A5] whitespace-nowrap shrink-0 transition-colors hover:text-[#F5F5F5]"
        >
          <span>Continue to The Problem</span>
          <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}
