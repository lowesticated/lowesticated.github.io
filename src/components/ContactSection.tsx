import { useState } from 'react';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { AboutReceipt } from './AboutReceipt';
import { MotionReveal } from './MotionReveal';

const EMAIL_ADDRESS = 'julianalouise1819@gmail.com';
const INSTAGRAM_HANDLE = '@lowesticated';
const INSTAGRAM_URL = 'https://instagram.com/lowesticated';

export function ContactSection() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL_ADDRESS);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 sm:py-32 px-5 sm:px-8 bg-white dark:bg-[#15172E] transition-colors duration-200"
    >
      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
        {/* Left Column: Modeled After Reference Contact Layout (Headline + Subtitle + Underlined Email & Instagram) */}
        <MotionReveal className="lg:col-span-6">
          <h2
            id="contact-heading"
            className="font-display-playful text-[clamp(2.9rem,6vw,4.8rem)] font-medium tracking-[-0.03em] leading-[0.98] text-[#141232] dark:text-[#F3F5FF]"
          >
            Let&apos;s
            <br />
            <em className="italic font-normal text-[#220DA2] dark:text-[#8F9CFF]">
              connect.
            </em>
          </h2>

          <p className="mt-6 text-base sm:text-lg leading-relaxed text-[#4D4F75] dark:text-[#A6ABD1] max-w-md">
            Open to feedback, collaborations, and friendly chats.
          </p>

          {/* Clean Unboxed Underlined Email & Instagram Stack */}
          <div className="mt-9 space-y-5">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
              <a
                href={`mailto:${EMAIL_ADDRESS}`}
                className="group inline-flex items-center gap-2 text-lg sm:text-[22px] font-normal text-[#141232] dark:text-[#F3F5FF] border-b border-[#141232]/45 dark:border-[#F3F5FF]/45 hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] pb-1.5 transition-colors break-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
              >
                <span>{EMAIL_ADDRESS}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[#4D4F75] dark:text-[#A6ABD1] group-hover:text-[#220DA2] dark:group-hover:text-[#8F9CFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy email address"
                className="inline-flex items-center gap-1.5 py-1 text-xs font-mono text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
              >
                {copied ? (
                  <>
                    <Check
                      className="w-3.5 h-3.5 text-[#220DA2] dark:text-[#8F9CFF]"
                      aria-hidden="true"
                    />
                    <span className="text-[#220DA2] dark:text-[#8F9CFF]">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Copy</span>
                  </>
                )}
              </button>
            </div>

            <div>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Juliana Olaño's Instagram profile @lowesticated"
                className="group inline-flex items-center gap-2 text-lg sm:text-[22px] font-normal text-[#141232] dark:text-[#F3F5FF] border-b border-[#141232]/45 dark:border-[#F3F5FF]/45 hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] pb-1.5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
              >
                <span>{INSTAGRAM_HANDLE}</span>
                <ArrowUpRight
                  className="w-4 h-4 shrink-0 text-[#4D4F75] dark:text-[#A6ABD1] group-hover:text-[#220DA2] dark:group-hover:text-[#8F9CFF] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>
        </MotionReveal>

        {/* Right Column: Scroll-Triggered & Off-Duty-Triggered Receipt */}
        <div className="lg:col-span-6">
          <AboutReceipt />
        </div>
      </div>
    </section>
  );
}
