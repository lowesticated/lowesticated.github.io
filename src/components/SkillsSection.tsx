import { ArrowUpRight, CheckCircle2, ClipboardCheck, Layers, Palette, PenTool } from 'lucide-react';
import { ACTUAL_SKILLS, BLOOMHUB_EXPERIENCE } from '../data/projects';
import { MotionReveal } from './MotionReveal';

interface SkillsSectionProps {
  onOpenBloomHub: () => void;
}

const SKILL_ICONS: Record<string, typeof Palette> = {
  canva: Palette,
  figma: Layers,
  'graphic-design': PenTool,
};

export function SkillsSection({ onOpenBloomHub }: SkillsSectionProps) {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="py-20 sm:py-28 px-5 sm:px-8 bg-white dark:bg-[#15172E] border-b border-[#D5DAF4] dark:border-[#2A2E54] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto">
        {/* Section Intro */}
        <MotionReveal>
          <div className="max-w-2xl pb-10 border-b border-[#D5DAF4] dark:border-[#2A2E54]">
            <p className="text-sm font-medium text-[#220DA2] dark:text-[#8F9CFF] mb-2">
              Skills &amp; Experience
            </p>
            <h2
              id="skills-heading"
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[#141232] dark:text-[#F3F5FF]"
              style={{ textWrap: 'balance' }}
            >
              What I can currently do,{' '}
              <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">honestly</em>.
            </h2>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
              I&apos;m still learning and growing at my own pace. Here is an accurate snapshot of
              the tools I actually use today and the kind of work I&apos;ve contributed to so far.
            </p>
          </div>
        </MotionReveal>

        {/* Part 1: Three Genuine Current Skills */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8">
          {ACTUAL_SKILLS.map((skill, index) => {
            const Icon = SKILL_ICONS[skill.id] ?? Palette;
            return (
              <MotionReveal key={skill.id} delay={index * 0.08} className="flex">
                <div className="flex-1 flex flex-col justify-between bg-[#F3F5FF] dark:bg-[#0D0E1D] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-2xl p-6 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <div className="w-10 h-10 rounded-xl bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] text-[#220DA2] dark:text-[#8F9CFF] flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </div>
                      <span className="font-mono text-xs text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="text-xl font-medium text-[#141232] dark:text-[#F3F5FF]">
                      {skill.name}
                    </h3>
                    <p className="mt-1 text-xs font-mono text-[#220DA2] dark:text-[#8F9CFF]">
                      {skill.level}
                    </p>

                    <p className="mt-3.5 text-sm leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                      {skill.summary}
                    </p>
                  </div>

                  <ul className="mt-6 pt-5 border-t border-[#D5DAF4] dark:border-[#2A2E54] space-y-2.5 text-xs sm:text-[13px] leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                    {skill.details.map((detail) => (
                      <li key={detail} className="flex items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#220DA2] dark:bg-[#8F9CFF] shrink-0"
                        />
                        <span>{detail}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </MotionReveal>
            );
          })}
        </div>

        {/* Part 2: Honest Project Experience — BloomHub System */}
        <MotionReveal delay={0.12} className="mt-10">
          <div className="bg-[#F3F5FF] dark:bg-[#0D0E1D] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-2xl p-6 sm:p-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              <div className="lg:col-span-5 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono text-[#220DA2] dark:text-[#8F9CFF]">
                  <ClipboardCheck className="w-4 h-4" aria-hidden="true" />
                  <span>Project Experience</span>
                </div>
                <h3 className="text-2xl font-medium text-[#141232] dark:text-[#F3F5FF]">
                  {BLOOMHUB_EXPERIENCE.project}
                </h3>
                <p className="text-sm font-medium text-[#141232] dark:text-[#E2E6FF]">
                  {BLOOMHUB_EXPERIENCE.role}
                </p>
                <p className="text-sm leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1]">
                  {BLOOMHUB_EXPERIENCE.honestNote}
                </p>

                <div className="pt-2 flex flex-wrap items-center gap-5">
                  <button
                    type="button"
                    onClick={onOpenBloomHub}
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#220DA2] dark:text-[#8F9CFF] hover:underline underline-offset-4 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-sm"
                  >
                    <span>View BloomHub details</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>

                  <a
                    href="https://bloomhub.shop/portal/index.php"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 min-h-[40px] text-sm font-medium text-[#141232] dark:text-[#F3F5FF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] underline decoration-[#141232]/30 dark:decoration-[#F3F5FF]/35 underline-offset-4 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-sm"
                  >
                    <span>Visit Live Site</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-7 lg:pl-6 lg:border-l border-[#D5DAF4] dark:border-[#2A2E54]">
                <p className="text-xs font-mono text-[#4D4F75] dark:text-[#A6ABD1] mb-4">
                  My Actual Responsibilities
                </p>
                <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {BLOOMHUB_EXPERIENCE.responsibilities.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-[#141232] dark:text-[#E2E6FF] bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-xl p-3.5"
                    >
                      <CheckCircle2
                        className="w-4 h-4 text-[#220DA2] dark:text-[#8F9CFF] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </MotionReveal>
      </div>
    </section>
  );
}
