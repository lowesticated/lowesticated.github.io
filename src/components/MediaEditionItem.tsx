import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import type { ProjectItem } from '../utils/portfolioLogic';

interface MediaEditionItemProps {
  project: ProjectItem;
  index?: number;
  previewImageUrl?: string;
  onSelect: (project: ProjectItem) => void;
}

export function MediaEditionItem({
  project,
  index = 0,
  previewImageUrl,
  onSelect,
}: MediaEditionItemProps) {
  const prefersReduced = useReducedMotion();
  const primaryImage = previewImageUrl ?? project.gallery[0]?.src;
  const isCollage = !previewImageUrl && project.cardLayout === 'editorial-collage' && project.gallery.length >= 2;

  return (
    <motion.article
      data-testid={`work-item-${project.id}`}
      className="flex flex-col"
      initial={prefersReduced ? false : { opacity: 0, y: 20, scale: 0.985 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{
        duration: 0.52,
        delay: (index % 3) * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
    >
      {/* Clickable Project Visual Showcase Frame */}
      <button
        type="button"
        onClick={() => onSelect(project)}
        aria-label={`Open ${project.title} details and gallery`}
        className="group relative w-full aspect-[16/10] rounded-2xl overflow-hidden border border-[#D5DAF4] dark:border-[#2A2E54] bg-white dark:bg-[#15172E] text-left cursor-pointer transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:shadow-md hover:shadow-[#220DA2]/[0.08] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-4 focus-visible:ring-offset-[#F3F5FF] dark:focus-visible:ring-offset-[#0D0E1D]"
      >
        {isCollage ? (
          /* Editorial Magazine Cover + Foldable Zine Spread Showcase */
          <div className="relative w-full h-full bg-[#ECEFFB] dark:bg-[#101226] p-3.5 sm:p-4 flex items-center justify-center gap-3 overflow-hidden">
            <div className="h-full aspect-[3/4] rounded-lg overflow-hidden shadow-md border border-[#D5DAF4]/90 dark:border-[#2A2E54] bg-white shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-0.5 group-hover:-rotate-[1deg]">
              <img
                src={project.gallery[0].src}
                alt={project.gallery[0].label}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
            </div>

            <div className="flex-1 h-full flex flex-col gap-2 min-w-0">
              <div className="flex-1 rounded-lg overflow-hidden shadow-sm border border-[#D5DAF4]/90 dark:border-[#2A2E54] bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                <img
                  src={project.gallery[1].src}
                  alt={project.gallery[1].label}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              {project.gallery[2] && (
                <div className="flex-1 rounded-lg overflow-hidden shadow-sm border border-[#D5DAF4]/90 dark:border-[#2A2E54] bg-white transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-0.5">
                  <img
                    src={project.gallery[2].src}
                    alt={project.gallery[2].label}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover object-bottom"
                  />
                </div>
              )}
            </div>
          </div>
        ) : primaryImage ? (
          <img
            src={primaryImage}
            alt={`${project.title} preview`}
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover object-top transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.025]"
          />
        ) : null}
      </button>

      {/* Clean Unboxed Editorial Metadata & Actions Below Visual */}
      <div className="mt-4 px-1 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-baseline justify-between gap-3">
            <button
              type="button"
              onClick={() => onSelect(project)}
              className="text-left text-xl font-semibold text-[#141232] dark:text-[#F3F5FF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
            >
              <h3>{project.title}</h3>
            </button>
            <span className="font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums shrink-0">
              {project.indexNumber}
            </span>
          </div>

          <p className="mt-1 text-xs font-mono text-[#4D4F75] dark:text-[#A6ABD1]">
            {project.roleLabel} <span aria-hidden="true">·</span> {project.category}
            {project.gallery.length > 1 && (
              <>
                {' '}
                <span aria-hidden="true">·</span> {project.gallery.length} visuals
              </>
            )}
          </p>

          <p className="mt-2.5 text-sm leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
            {project.shortDescription}
          </p>
        </div>

        {/* Clean Unboxed Action Row */}
        <div className="mt-4 pt-3 border-t border-[#D5DAF4] dark:border-[#2A2E54] flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => onSelect(project)}
            className="group inline-flex items-center gap-1 text-xs font-medium text-[#220DA2] dark:text-[#8F9CFF] hover:underline underline-offset-4 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
          >
            <span>{project.gallery.length > 1 ? 'View gallery & details' : 'View details'}</span>
            <ArrowUpRight
              className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </button>

          {project.externalLink && (
            <a
              href={project.externalLink.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#141232] dark:text-[#F3F5FF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] underline decoration-[#141232]/30 dark:decoration-[#F3F5FF]/35 hover:decoration-[#220DA2] dark:hover:decoration-[#8F9CFF] underline-offset-4 whitespace-nowrap transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
            >
              <span>{project.externalLink.label}</span>
              <ExternalLink className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
}
