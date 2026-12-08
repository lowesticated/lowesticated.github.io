import { motion } from 'motion/react';
import type { IntroPhase } from '../utils/portfolioLogic';
import type { NavSectionId } from './Navbar';

interface SideSectionNavProps {
  introPhase: IntroPhase;
  activeSection: NavSectionId;
  onNavigate: (section: NavSectionId) => void;
}

const SIDE_SECTIONS: { id: NavSectionId; label: string; ariaLabel: string }[] = [
  { id: 'home', label: 'hello', ariaLabel: 'Scroll to Home' },
  { id: 'works', label: 'work', ariaLabel: 'Scroll to Work' },
  { id: 'skills', label: 'skills', ariaLabel: 'Scroll to Skills' },
  { id: 'certificates', label: 'certs', ariaLabel: 'Scroll to E-Certificates' },
  { id: 'about', label: 'about', ariaLabel: 'Scroll to About Me' },
  { id: 'contact', label: 'say hi', ariaLabel: 'Scroll to Contact' },
];

export function SideSectionNav({
  introPhase,
  activeSection,
  onNavigate,
}: SideSectionNavProps) {
  if (introPhase !== 'settled') {
    return null;
  }

  return (
    <nav
      aria-label="Page sections"
      data-testid="side-section-nav"
      className="hidden lg:flex fixed right-5 xl:right-7 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-4"
    >
      {SIDE_SECTIONS.map((section) => {
        const isActive = activeSection === section.id;
        return (
          <button
            key={section.id}
            type="button"
            onClick={() => onNavigate(section.id)}
            aria-label={section.ariaLabel}
            aria-current={isActive ? 'location' : undefined}
            className="group flex items-center gap-3 py-0.5 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-sm"
          >
            <span
              className={`text-[13px] tracking-[-0.01em] transition-all duration-200 select-none ${
                isActive
                  ? 'opacity-100 translate-x-0 text-[#141232] dark:text-[#F3F5FF] font-medium'
                  : 'opacity-0 translate-x-1.5 group-hover:opacity-100 group-hover:translate-x-0 text-[#4D4F75] dark:text-[#A6ABD1] font-normal'
              }`}
            >
              {section.label}
            </span>

            <span className="relative flex items-center justify-center w-3.5 h-6">
              {isActive ? (
                <motion.span
                  layoutId="side-nav-active-pill"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="w-[5px] h-[22px] rounded-full bg-[#141232] dark:bg-[#F3F5FF]"
                />
              ) : (
                <span className="w-[7px] h-[7px] rounded-full bg-[#141232]/25 dark:bg-[#F3F5FF]/25 group-hover:w-[11px] group-hover:h-[11px] group-hover:bg-[#141232] dark:group-hover:bg-[#F3F5FF] transition-all duration-200" />
              )}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
