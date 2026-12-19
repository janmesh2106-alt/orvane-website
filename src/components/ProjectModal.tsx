import { useEffect, useState } from 'react';
import { ExternalLink, X } from 'lucide-react';
import type { ProjectShowcase } from '../data/orvaneData';

interface ProjectModalProps {
  project: ProjectShowcase | null;
  onClose: () => void;
}

export function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [selectedImageIdx, setSelectedImageIdx] = useState(0);

  useEffect(() => {
    setSelectedImageIdx(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const images = project.gallery && project.gallery.length > 0
    ? project.gallery
    : [project.primaryImage];
  const currentImage = images[selectedImageIdx] ?? images[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050505]/90 p-4 backdrop-blur-sm md:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-y-auto border border-[#292929] bg-[#0B0B0B]"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#292929] bg-[#0B0B0B]/95 px-6 py-4 backdrop-blur-sm md:px-8">
          <div className="min-w-0">
            <p className="font-mono text-[11px] text-[#EF4937] tabular-nums">
              Project {project.index} <span aria-hidden="true" className="mx-2 text-[#525252]">·</span> {project.stageLabel}
            </p>
            <h3
              id="project-modal-title"
              className="mt-0.5 truncate font-serif text-[26px] font-medium leading-tight text-[#F5F5F5] md:text-[30px]"
            >
              {project.title}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center border border-[#292929] text-[#F5F5F5] transition-colors hover:border-[#EF4937] hover:text-[#EF4937]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 md:p-8">
          {/* Genuine screenshot frame */}
          <figure className="border border-[#292929] bg-[#050505]">
            <div className="aspect-[16/10] w-full overflow-hidden bg-[#050505]">
              <img
                src={currentImage.src}
                alt={currentImage.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
            </div>
            <figcaption className="flex flex-col gap-3 border-t border-[#292929] px-4 py-3 text-[12px] text-[#A5A5A5] sm:flex-row sm:items-center sm:justify-between">
              <span>{currentImage.caption}</span>
              {images.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  {images.map((img, idx) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setSelectedImageIdx(idx)}
                      className={`px-3 py-1.5 text-[11px] font-medium transition-colors ${
                        idx === selectedImageIdx
                          ? 'bg-[#EF4937] text-[#F5F5F5]'
                          : 'border border-[#292929] text-[#A5A5A5] hover:text-[#F5F5F5]'
                      }`}
                    >
                      View 0{idx + 1}
                    </button>
                  ))}
                </div>
              )}
            </figcaption>
          </figure>

          {/* Structured monograph metadata */}
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-12">
            <div className="space-y-6 md:col-span-7">
              <div>
                <h4 className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                  Overview
                </h4>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#F5F5F5]">
                  {project.overview}
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                  What it is designed to do
                </h4>
                <p className="mt-2 text-[15px] leading-[1.7] text-[#D4D4D4]">
                  {project.designedToDo}
                </p>
              </div>

              <div>
                <h4 className="text-[12px] font-medium tracking-[0.08em] text-[#A5A5A5]">
                  What was explored &amp; built
                </h4>
                <ul className="mt-3 space-y-2.5">
                  {project.exploredAndBuilt.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-3 text-[14px] leading-[1.6] text-[#F5F5F5]"
                    >
                      <span className="mt-2 h-1 w-1 shrink-0 bg-[#EF4937]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between gap-6 border-t border-[#292929] pt-6 md:col-span-5 md:border-t-0 md:border-l md:pt-0 md:pl-8">
              <dl className="space-y-5">
                <div className="border-b border-[#292929] pb-4">
                  <dt className="text-[12px] text-[#A5A5A5]">Category</dt>
                  <dd className="mt-1 text-[14px] font-medium text-[#F5F5F5]">
                    {project.category}
                  </dd>
                </div>
                <div className="border-b border-[#292929] pb-4">
                  <dt className="text-[12px] text-[#A5A5A5]">Current project stage</dt>
                  <dd className="mt-1 text-[14px] leading-[1.6] text-[#F5F5F5]">
                    {project.currentStage}
                  </dd>
                </div>
                <div>
                  <dt className="text-[12px] text-[#A5A5A5]">Provenance</dt>
                  <dd className="mt-1 text-[14px] leading-[1.6] text-[#EF4937]">
                    {project.disclosure}
                  </dd>
                </div>
              </dl>

              <div className="flex flex-col gap-3">
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 bg-[#EF4937] px-5 py-3 text-[13px] font-semibold tracking-[0.05em] text-[#F5F5F5] transition-colors hover:bg-[#d83c2b]"
                >
                  <span>Open Live Demonstration</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="inline-flex min-h-[44px] w-full items-center justify-center border border-[#292929] px-5 py-2.5 text-[12px] font-medium text-[#A5A5A5] transition-colors hover:border-[#F5F5F5] hover:text-[#F5F5F5]"
                >
                  Return to Selected Work
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
