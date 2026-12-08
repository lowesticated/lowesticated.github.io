import { motion } from 'motion/react';
import {
  filterProjects,
  type ProjectCategory,
  type ProjectItem,
} from '../utils/portfolioLogic';
import { MediaEditionItem } from './MediaEditionItem';
import { MotionReveal } from './MotionReveal';

interface WorksSectionProps {
  projects: ProjectItem[];
  activeCategory: ProjectCategory;
  onCategoryChange: (category: ProjectCategory) => void;
  onSelectProject: (project: ProjectItem) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'All',
  'Figma',
  'Canva',
  'Research & Testing',
];

export function WorksSection({
  projects,
  activeCategory,
  onCategoryChange,
  onSelectProject,
}: WorksSectionProps) {
  const visibleProjects = filterProjects(projects, activeCategory);

  return (
    <section
      id="works"
      aria-labelledby="works-heading"
      className="py-20 sm:py-28 px-5 sm:px-8 border-b border-[#D5DAF4] dark:border-[#2A2E54] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <MotionReveal>
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[#220DA2] dark:text-[#8F9CFF] mb-2">
              Selected Work
            </p>
            <h2
              id="works-heading"
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[#141232] dark:text-[#F3F5FF]"
              style={{ textWrap: 'balance' }}
            >
              Projects &amp; practice{' '}
              <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">pieces</em>.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4D4F75] dark:text-[#A6ABD1]">
              Selected student work across my Bankify Figma prototype, Canva magazine cover &amp;
              zine collection, and BloomHub system research &amp; testing.
            </p>
          </div>
        </MotionReveal>

        {/* Dedicated Single-Row Editorial Category Bar (Zero Wrapping, Zero Box Clutter) */}
        <MotionReveal delay={0.06}>
          <div className="mt-9 flex flex-wrap items-center justify-between gap-4 border-b border-[#D5DAF4] dark:border-[#2A2E54]">
            <div
              role="group"
              aria-label="Filter projects by category"
              className="flex items-center gap-6 sm:gap-8 overflow-x-auto no-scrollbar -mb-px"
            >
              {CATEGORIES.map((category) => {
                const isSelected = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => onCategoryChange(category)}
                    aria-pressed={isSelected}
                    className={`relative pb-3.5 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs ${
                      isSelected
                        ? 'text-[#220DA2] dark:text-[#8F9CFF]'
                        : 'text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#141232] dark:hover:text-[#F3F5FF]'
                    }`}
                  >
                    <span>{category}</span>
                    {isSelected && (
                      <motion.span
                        layoutId="work-category-underline"
                        transition={{ type: 'spring', stiffness: 460, damping: 34 }}
                        className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#220DA2] dark:bg-[#8F9CFF] rounded-full"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <p className="pb-3.5 font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums shrink-0">
              {visibleProjects.length} {visibleProjects.length === 1 ? 'Project' : 'Projects'}
            </p>
          </div>
        </MotionReveal>

        {/* Clean 3-Column Minimalist Project Grid */}
        <div
          data-testid="works-grid"
          className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-10"
        >
          {visibleProjects.map((project, index) => (
            <MediaEditionItem
              key={project.id}
              project={project}
              index={index}
              onSelect={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
