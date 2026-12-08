import { ArrowDownRight } from 'lucide-react';
import { MotionReveal } from './MotionReveal';

interface HeroSectionProps {
  onExploreWorks: () => void;
  onExploreSkills: () => void;
}

export function HeroSection({ onExploreWorks, onExploreSkills }: HeroSectionProps) {
  return (
    <section
      id="home"
      className="min-h-[calc(100vh-4rem)] pt-28 pb-14 sm:pt-36 sm:pb-16 px-5 sm:px-8 border-b border-[#D5DAF4] dark:border-[#2A2E54] flex flex-col justify-between"
    >
      <div className="max-w-6xl mx-auto w-full flex-1 flex flex-col justify-between gap-12 sm:gap-16">
        {/* Top Editorial Kicker Rule */}
        <MotionReveal y={10} delay={0.02}>
          <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#D5DAF4] dark:border-[#2A2E54] text-xs sm:text-sm text-[#4D4F75] dark:text-[#A6ABD1]">
            <span className="font-medium text-[#141232] dark:text-[#F3F5FF]">
              Juliana Olaño
            </span>
            <span className="font-mono text-xs">
              Web &amp; Visual Design Portfolio
            </span>
          </div>
        </MotionReveal>

        {/* Center High-Impact Display Statement + Subtle Intro + Distinctive CTA */}
        <div className="my-auto py-4 sm:py-6 max-w-5xl">
          <MotionReveal y={20} delay={0.08}>
            <h1
              className="font-display-playful text-[clamp(2.85rem,7vw,5.85rem)] font-medium tracking-[-0.03em] leading-[1.02] text-[#141232] dark:text-[#F3F5FF]"
              style={{ textWrap: 'balance' }}
            >
              Shaping{' '}
              <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">
                thoughtful
              </em>{' '}
              layouts and clean visual work for the web.
            </h1>
          </MotionReveal>

          <MotionReveal y={16} delay={0.14}>
            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center justify-between gap-7">
              <p className="text-base sm:text-lg leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1] max-w-[42ch]">
                Hi, I&apos;m Juliana—a curious student learning to turn simple ideas into calm,
                intentional pages.
              </p>

              {/* Elevated Tactile Signature CTA */}
              <button
                type="button"
                onClick={onExploreWorks}
                className="group self-start sm:self-auto inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 min-h-[54px] rounded-full bg-[#141232] dark:bg-[#F3F5FF] text-white dark:text-[#0D0E1D] hover:bg-[#220DA2] dark:hover:bg-[#8F9CFF] shadow-md shadow-[#220DA2]/15 dark:shadow-black/30 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-0.5 hover:shadow-lg hover:shadow-[#220DA2]/25 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F5FF] dark:focus-visible:ring-offset-[#0D0E1D]"
              >
                <span className="font-display-playful italic text-lg font-medium tracking-[-0.01em]">
                  See my work
                </span>
                <span className="w-9 h-9 rounded-full bg-white/15 dark:bg-[#0D0E1D]/15 group-hover:bg-white/25 dark:group-hover:bg-[#0D0E1D]/20 flex items-center justify-center transition-transform duration-300 group-hover:rotate-12">
                  <ArrowDownRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </span>
              </button>
            </div>
          </MotionReveal>
        </div>

        {/* Quiet Minimal Bottom Index Ledger */}
        <MotionReveal y={12} delay={0.2}>
          <div className="pt-6 border-t border-[#D5DAF4] dark:border-[#2A2E54] flex flex-wrap items-center justify-between gap-x-8 gap-y-3 text-xs sm:text-sm text-[#4D4F75] dark:text-[#A6ABD1]">
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
              <span>
                <span className="font-mono text-[11px] uppercase tracking-wider mr-2 opacity-75">
                  Focus
                </span>
                <span className="font-medium text-[#141232] dark:text-[#F3F5FF]">
                  Web &amp; Visual Design
                </span>
              </span>
              <span aria-hidden="true" className="text-[#D5DAF4] dark:text-[#2A2E54]">
                /
              </span>
              <button
                type="button"
                onClick={onExploreSkills}
                className="inline-flex items-center gap-2 hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors cursor-pointer"
              >
                <span className="font-mono text-[11px] uppercase tracking-wider opacity-75">
                  Tools
                </span>
                <span className="font-medium text-[#141232] dark:text-[#F3F5FF] underline underline-offset-4 decoration-[#D5DAF4] dark:decoration-[#2A2E54]">
                  Figma &amp; Canva
                </span>
              </button>
            </div>

            <span className="font-mono text-[11px] text-[#4D4F75] dark:text-[#A6ABD1]">
              Scroll to explore ↓
            </span>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
