import { MotionReveal } from './MotionReveal';

const PORTRAIT_IMAGE_SRC = '/assets/about/juliana-pixel-portrait.png';

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="py-20 sm:py-24 px-5 sm:px-8 border-b border-[#D5DAF4] dark:border-[#2A2E54] transition-colors duration-200"
    >
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col md:flex-row gap-8 lg:gap-12 items-start">
          {/* Left: Compact Pixel-Art Portrait Card (Theme-Matched Light/Dark Backdrop) */}
          <MotionReveal className="w-full max-w-[260px] shrink-0">
            <div
              data-testid="personal-photo-card"
              className="w-full bg-white dark:bg-[#15172E] border border-[#D5DAF4] dark:border-[#2A2E54] rounded-2xl p-3.5"
            >
              <div className="flex items-center justify-between text-[10px] font-mono text-[#4D4F75] dark:text-[#A6ABD1] mb-2.5">
                <span>Portrait</span>
                <span>JO</span>
              </div>

              <div className="relative aspect-[4/5] rounded-xl border border-[#D5DAF4]/80 dark:border-[#2A2E54] bg-gradient-to-b from-[#EEF1FF] via-[#E6EAFC] to-[#DCE2FA] dark:from-[#232852] dark:via-[#1B1F42] dark:to-[#13162F] overflow-hidden flex items-end justify-center pt-5 pb-4 px-5 transition-colors duration-200">
                {/* Soft theme-matched ground shadow under sneakers */}
                <span
                  aria-hidden="true"
                  className="absolute bottom-3.5 left-1/2 -translate-x-1/2 w-[56%] h-3.5 rounded-full bg-[#220DA2]/14 dark:bg-[#070812]/55 blur-[1px]"
                />
                <img
                  src={PORTRAIT_IMAGE_SRC}
                  alt="Juliana Olaño pixel-art portrait"
                  referrerPolicy="no-referrer"
                  className="relative z-10 h-full w-auto max-w-full object-contain [image-rendering:pixelated]"
                />
              </div>

              <div className="mt-2.5 pt-2 border-t border-[#D5DAF4] dark:border-[#2A2E54] flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-[#141232] dark:text-[#F3F5FF] truncate">
                  Juliana Olaño
                </span>
                <span className="text-[11px] font-mono text-[#4D4F75] dark:text-[#A6ABD1] shrink-0">
                  Student
                </span>
              </div>
            </div>
          </MotionReveal>

          {/* Right: Tight Heading, Preserved Quote & Focused Personal Introduction */}
          <MotionReveal delay={0.08} className="flex-1 min-w-0">
            <p className="text-sm font-medium text-[#220DA2] dark:text-[#8F9CFF] mb-2">
              About Me
            </p>
            <h2
              id="about-heading"
              className="text-3xl sm:text-4xl font-medium tracking-tight text-[#141232] dark:text-[#F3F5FF]"
              style={{ textWrap: 'balance' }}
            >
              A little{' '}
              <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">about me</em>.
            </h2>

            {/* Preserved quote hinting at her initials */}
            <blockquote className="mt-5 pl-4 sm:pl-5 border-l-2 border-[#220DA2] dark:border-[#8F9CFF] font-display-playful italic text-lg sm:text-[20px] leading-snug text-[#141232] dark:text-[#F3F5FF] max-w-[48ch]">
              &ldquo;Always keeping my hands on the wheel—steering my own path with curiosity,
              patience, and care.&rdquo;
            </blockquote>

            <div className="mt-5 space-y-4 text-[15px] sm:text-base leading-[1.72] text-[#4D4F75] dark:text-[#A6ABD1] max-w-[60ch]">
              <p>
                Hi, I&apos;m{' '}
                <span className="font-semibold text-[#141232] dark:text-[#F3F5FF]">
                  Juliana Olaño
                </span>
                —a student learning more about web design and basic graphic design. Most of my
                hands-on design practice so far has been in{' '}
                <span className="font-medium text-[#141232] dark:text-[#F3F5FF]">Canva</span>,
                customizing templates into clean layouts like magazines, zines, and brochures using
                references, and in{' '}
                <span className="font-medium text-[#141232] dark:text-[#F3F5FF]">Figma</span>,
                where I&apos;m practicing beginner website prototypes.
              </p>
              <p>
                On team projects like the BloomHub system, I contributed by leading the research
                and helping test the system—checking buttons, features, and responsiveness, and
                pointing out bugs so things work smoothly for users. I still have plenty to
                learn, and I enjoy taking it one step at a time.
              </p>
            </div>
          </MotionReveal>
        </div>
      </div>
    </section>
  );
}
