import { useState } from 'react';
import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PROJECTS, type ProjectShowcase } from '../data/orvaneData';
import { ProjectModal } from './ProjectModal';

export function StageWork() {
  const [selectedProject, setSelectedProject] = useState<ProjectShowcase | null>(null);

  return (
    <section
      id="work"
      aria-labelledby="work-heading"
      className="border-t border-[#292929] bg-[#050505] py-24 md:py-32"
    >
      <div className="mx-auto max-w-[1380px] px-6 md:px-10">
        {/* Header with honest independent-project framing */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="text-[12px] font-medium tracking-[0.14em] text-[#A5A5A5]">
              Stage 05 <span aria-hidden="true" className="mx-2 text-[#525252]">/</span> Selected Work
            </p>
            <h2
              id="work-heading"
              className="mt-4 font-serif text-[clamp(2.1rem,4.4vw,3.85rem)] font-medium leading-[1.08] text-[#F5F5F5]"
            >
              Real applications, built and demonstrated live.
            </h2>
          </div>

          <p className="max-w-sm text-[13px] leading-[1.65] text-[#A5A5A5] lg:text-right">
            Every showcase below uses genuine screenshots from live independent projects and demonstrations developed by ORVANE’s founder — not client deployments.
          </p>
        </div>

        {/* Three distinct editorial compositions — equal visual stature for all 3 projects */}
        <div className="mt-16 space-y-24 md:mt-20 md:space-y-32">
          {PROJECTS.map((project, idx) => {
            const isReversed = idx === 1;
            const isFullFeature = idx === 2;

            return (
              <article
                key={project.id}
                className="border-t border-[#292929] pt-10 md:pt-14"
              >
                {/* Unboxed editorial metadata line */}
                <div className="flex flex-wrap items-baseline justify-between gap-4 text-[12px] text-[#A5A5A5]">
                  <p>
                    <span className="font-mono text-[#EF4937] tabular-nums">
                      Project {project.index}
                    </span>
                    <span aria-hidden="true" className="mx-2.5 text-[#525252]">·</span>
                    <span>{project.category}</span>
                  </p>
                  <p className="text-[#A5A5A5]">{project.stageLabel}</p>
                </div>

                {isFullFeature ? (
                  /* Composition 03 (KAIROS): Full-width architectural showcase with structured metadata below */
                  <div className="mt-8">
                    <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-end">
                      <div className="lg:col-span-6">
                        <h3 className="font-serif text-[clamp(2rem,3.6vw,3.2rem)] font-medium leading-[1.08] text-[#F5F5F5]">
                          {project.title}
                        </h3>
                      </div>
                      <div className="lg:col-span-6">
                        <p className="text-[16px] leading-[1.7] text-[#D4D4D4]">
                          {project.overview}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`Inspect ${project.title} screenshots and breakdown`}
                      className="group mt-8 block w-full overflow-hidden border border-[#292929] bg-[#0B0B0B] text-left transition-colors duration-200 hover:border-[#EF4937]"
                    >
                      <div className="aspect-[16/9] w-full overflow-hidden bg-[#050505]">
                        <img
                          src={project.primaryImage.src}
                          alt={project.primaryImage.alt}
                          loading="lazy"
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                        />
                      </div>
                    </button>

                    <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
                      <div className="lg:col-span-5">
                        <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                          What it is designed to do
                        </p>
                        <p className="mt-2 text-[14px] leading-[1.7] text-[#D4D4D4]">
                          {project.designedToDo}
                        </p>
                      </div>
                      <div className="lg:col-span-4">
                        <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                          Current stage &amp; provenance
                        </p>
                        <p className="mt-2 text-[14px] leading-[1.65] text-[#D4D4D4]">
                          {project.currentStage}
                        </p>
                        <p className="mt-2 text-[12px] text-[#EF4937]">
                          {project.disclosure}
                        </p>
                      </div>
                      <div className="flex flex-wrap items-center gap-3 lg:col-span-3 lg:flex-col lg:items-stretch">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#EF4937] px-5 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d83c2b]"
                        >
                          <span>Explore Project</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[44px] items-center justify-center gap-2 border border-[#292929] px-5 py-2.5 text-[12px] font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F5F5]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Compositions 01 & 02: Asymmetric editorial splits giving equal visual prominence */
                  <div className="mt-8 grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
                    {/* Screenshot column */}
                    <div
                      className={`lg:col-span-7 ${isReversed ? 'lg:order-2' : 'lg:order-1'}`}
                    >
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        aria-label={`Inspect ${project.title} screenshots and breakdown`}
                        className="group block w-full overflow-hidden border border-[#292929] bg-[#0B0B0B] text-left transition-colors duration-200 hover:border-[#EF4937]"
                      >
                        <div className="aspect-[16/10] w-full overflow-hidden bg-[#050505]">
                          <img
                            src={project.primaryImage.src}
                            alt={project.primaryImage.alt}
                            loading="lazy"
                            referrerPolicy="no-referrer"
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                          />
                        </div>
                        <div className="border-t border-[#292929] px-4 py-2.5 text-[12px] text-[#A5A5A5]">
                          {project.primaryImage.caption}
                        </div>
                      </button>
                    </div>

                    {/* Editorial copy column */}
                    <div
                      className={`flex flex-col justify-between lg:col-span-5 ${
                        isReversed ? 'lg:order-1' : 'lg:order-2'
                      }`}
                    >
                      <div>
                        <h3 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-medium leading-[1.08] text-[#F5F5F5]">
                          {project.title}
                        </h3>
                        <p className="mt-5 text-[15px] leading-[1.7] text-[#F5F5F5]">
                          {project.overview}
                        </p>

                        <div className="mt-6 border-t border-[#292929] pt-5">
                          <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                            What it is designed to do
                          </p>
                          <p className="mt-2 text-[14px] leading-[1.65] text-[#D4D4D4]">
                            {project.designedToDo}
                          </p>
                        </div>

                        <div className="mt-5 border-t border-[#292929] pt-5">
                          <p className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                            Current stage
                          </p>
                          <p className="mt-1.5 text-[14px] leading-[1.6] text-[#D4D4D4]">
                            {project.currentStage}
                          </p>
                          <p className="mt-2 text-[12px] text-[#EF4937]">
                            {project.disclosure}
                          </p>
                        </div>
                      </div>

                      <div className="mt-8 flex flex-wrap items-center gap-4">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex min-h-[48px] items-center gap-2 bg-[#EF4937] px-6 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:bg-[#d83c2b]"
                        >
                          <span>Explore Project</span>
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </button>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex min-h-[48px] items-center gap-2 border border-[#292929] px-5 py-3 text-[13px] font-medium text-[#F5F5F5] whitespace-nowrap shrink-0 transition-colors hover:border-[#F5F5F5]"
                        >
                          <span>Live Demo</span>
                          <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                )}
              </article>
            );
          })}
        </div>
      </div>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}
