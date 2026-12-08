import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import type { ProjectItem } from '../utils/portfolioLogic';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  totalCount: number;
  currentIndex: number;
  onClose: () => void;
  onNavigate: (direction: 'prev' | 'next') => void;
}

export function ProjectDetailModal({
  project,
  totalCount,
  currentIndex,
  onClose,
  onNavigate,
}: ProjectDetailModalProps) {
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);
  const [activeSlideIndex, setActiveSlideIndex] = useState(0);

  // Reset gallery slide whenever switching projects
  useEffect(() => {
    setActiveSlideIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    closeButtonRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onNavigate('next');
      } else if (event.key === 'ArrowLeft') {
        onNavigate('prev');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose, onNavigate]);

  if (!project) return null;

  const slides = project.gallery;
  const activeSlide = slides[activeSlideIndex] ?? slides[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      data-testid="project-detail-modal"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8"
    >
      {/* Backdrop */}
      <div
        aria-hidden="true"
        onClick={onClose}
        className="absolute inset-0 bg-[#141232]/60 dark:bg-black/75 backdrop-blur-xs"
      />

      {/* Clean Project Detail & Multi-Visual Gallery Sheet */}
      <div className="relative z-10 w-full max-w-5xl max-h-[90vh] bg-[#F3F5FF] dark:bg-[#0D0E1D] border border-[#C6CEF2] dark:border-[#2A2E54] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 bg-white dark:bg-[#15172E] border-b border-[#D5DAF4] dark:border-[#2A2E54] shrink-0">
          <p className="text-xs sm:text-sm text-[#4D4F75] dark:text-[#A6ABD1] truncate font-mono tabular-nums">
            {project.indexNumber} <span aria-hidden="true">·</span> {project.category}{' '}
            <span aria-hidden="true">·</span> {project.roleLabel}
          </p>

          <div className="flex items-center gap-2 shrink-0">
            <span className="hidden sm:inline font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums mr-2">
              {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
            </span>
            <button
              type="button"
              onClick={() => onNavigate('prev')}
              aria-label="Previous project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5DAF4] dark:border-[#2A2E54] bg-[#F3F5FF] dark:bg-[#0D0E1D] text-[#141232] dark:text-[#F3F5FF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('next')}
              aria-label="Next project"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5DAF4] dark:border-[#2A2E54] bg-[#F3F5FF] dark:bg-[#0D0E1D] text-[#141232] dark:text-[#F3F5FF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
            <button
              ref={closeButtonRef}
              type="button"
              onClick={onClose}
              aria-label="Close project details"
              className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#141232] dark:bg-[#737FFF] text-white dark:text-[#0D0E1D] hover:bg-[#220DA2] dark:hover:bg-[#8F9CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-2"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="overflow-y-auto p-5 sm:p-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left Column: Interactive Project Media Gallery */}
            <div className="lg:col-span-6">
              <div className="bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-xl p-3.5 sm:p-4">
                {activeSlide && (
                  <>
                    <div className="relative overflow-hidden rounded-lg border border-[#D5DAF4]/80 dark:border-[#2A2E54] bg-[#F3F5FF] dark:bg-[#0D0E1D] aspect-[4/3] flex items-center justify-center">
                      <img
                        src={activeSlide.src}
                        alt={`${project.title} — ${activeSlide.label}`}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-contain p-1.5"
                      />

                      {slides.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSlideIndex(
                                (activeSlideIndex - 1 + slides.length) % slides.length
                              )
                            }
                            aria-label="Previous image"
                            className="absolute left-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 dark:bg-[#15172E]/90 border border-[#D5DAF4] dark:border-[#2A2E54] text-[#141232] dark:text-[#F3F5FF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2]"
                          >
                            <ChevronLeft className="w-4 h-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveSlideIndex((activeSlideIndex + 1) % slides.length)
                            }
                            aria-label="Next image"
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 inline-flex items-center justify-center w-8 h-8 rounded-full bg-white/90 dark:bg-[#15172E]/90 border border-[#D5DAF4] dark:border-[#2A2E54] text-[#141232] dark:text-[#F3F5FF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] shadow-sm cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2]"
                          >
                            <ChevronRight className="w-4 h-4" />
                          </button>
                        </>
                      )}
                    </div>

                    {/* Active Slide Caption */}
                    <div className="mt-3.5 px-1">
                      <div className="flex items-baseline justify-between gap-3">
                        <p className="text-xs font-semibold text-[#141232] dark:text-[#F3F5FF]">
                          {activeSlide.label}
                        </p>
                        {slides.length > 1 && (
                          <span className="font-mono text-[11px] text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums shrink-0">
                            {activeSlideIndex + 1} / {slides.length}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-xs leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                        {activeSlide.caption}
                      </p>
                    </div>

                    {/* Multi-Image Thumbnail Switcher */}
                    {slides.length > 1 && (
                      <div
                        role="group"
                        aria-label={`${project.title} gallery thumbnails`}
                        className="mt-3.5 pt-3 border-t border-[#E9ECFC] dark:border-[#2A2E54] grid grid-cols-4 gap-2"
                      >
                        {slides.map((slide, idx) => {
                          const isSelected = idx === activeSlideIndex;
                          return (
                            <button
                              key={slide.src}
                              type="button"
                              onClick={() => setActiveSlideIndex(idx)}
                              aria-label={`View ${slide.label}`}
                              aria-pressed={isSelected}
                              className={`relative aspect-[4/3] rounded-md overflow-hidden border bg-[#F3F5FF] dark:bg-[#0D0E1D] transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] ${
                                isSelected
                                  ? 'border-[#220DA2] dark:border-[#8F9CFF] ring-2 ring-[#220DA2]/25 dark:ring-[#8F9CFF]/30'
                                  : 'border-[#D5DAF4] dark:border-[#2A2E54] opacity-75 hover:opacity-100'
                              }`}
                            >
                              <img
                                src={slide.src}
                                alt={slide.label}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover"
                              />
                            </button>
                          );
                        })}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>

            {/* Right Column: Honest Details & Direct Link CTA */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <p className="text-xs font-mono text-[#220DA2] dark:text-[#8F9CFF] mb-1.5">
                  {project.roleLabel}
                </p>
                <h2
                  id="project-modal-title"
                  className="text-2xl sm:text-3xl font-medium tracking-tight text-[#141232] dark:text-[#F3F5FF]"
                >
                  {project.title}
                </h2>
                <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                  {project.overview}
                </p>

                {project.externalLink && (
                  <div className="mt-5">
                    <a
                      href={project.externalLink.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-testid={`modal-external-link-${project.id}`}
                      className="inline-flex items-center gap-2 min-h-[42px] px-5 py-2.5 rounded-full bg-[#220DA2] dark:bg-[#8F9CFF] text-white dark:text-[#0D0E1D] text-sm font-medium hover:opacity-92 transition-opacity whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-2"
                    >
                      <span>{project.externalLink.label}</span>
                      <ExternalLink className="w-4 h-4 shrink-0" aria-hidden="true" />
                    </a>
                  </div>
                )}
              </div>

              <div className="pt-5 border-t border-[#D5DAF4] dark:border-[#2A2E54]">
                <h3 className="text-sm font-semibold text-[#141232] dark:text-[#F3F5FF] mb-3">
                  Approach &amp; Steps
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {project.processNotes.map((step) => (
                    <div
                      key={step.label}
                      className="bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-xl p-3.5"
                    >
                      <p className="font-mono text-xs font-medium text-[#220DA2] dark:text-[#8F9CFF]">
                        {step.label}
                      </p>
                      <p className="mt-1.5 text-xs leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                        {step.detail}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#D5DAF4] dark:border-[#2A2E54] grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-sm font-semibold text-[#141232] dark:text-[#F3F5FF] mb-2.5">
                    My Contribution
                  </h3>
                  <ul className="space-y-2 text-sm text-[#4D4F75] dark:text-[#A6ABD1]">
                    {project.responsibilities.map((item) => (
                      <li
                        key={item}
                        className="pb-2 border-b border-[#D5DAF4]/60 dark:border-[#2A2E54]/70 last:border-b-0"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="text-sm font-semibold text-[#141232] dark:text-[#F3F5FF] mb-2.5">
                    Tools &amp; Focus
                  </h3>
                  <ul className="space-y-2 text-sm text-[#141232] dark:text-[#F3F5FF]">
                    {project.tools.map((tool) => (
                      <li
                        key={tool}
                        className="pb-2 border-b border-[#D5DAF4]/60 dark:border-[#2A2E54]/70 last:border-b-0 font-medium"
                      >
                        {tool}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
