import { useRef, useState } from 'react';
import { AnimatePresence, motion, useInView, useReducedMotion } from 'motion/react';
import type { ReceiptMode } from '../utils/portfolioLogic';

interface ReceiptLineItem {
  label: string;
  note: string;
  qty: string;
}

interface ReceiptModeData {
  orderNumber: string;
  headline: string;
  items: ReceiptLineItem[];
  totalLabel: string;
  totalValue: string;
  footerNote: string;
}

const RECEIPT_DATA: Record<ReceiptMode, ReceiptModeData> = {
  work: {
    orderNumber: 'order #01',
    headline: 'Learning clean web & visual layouts, one step at a time.',
    items: [
      { label: 'Canva magazines & zines', note: 'templates & editorial layouts', qty: 'x1' },
      { label: 'Figma website prototypes', note: 'beginner practice', qty: 'x1' },
      { label: 'Basic graphic design', note: 'spacing & visual order', qty: 'x1' },
      { label: 'BloomHub research & QA', note: 'buttons, bugs & flow', qty: 'x1' },
    ],
    totalLabel: 'TOTAL · curiosity',
    totalValue: '100%',
    footerNote: 'always learning · thank you',
  },
  'off-duty': {
    orderNumber: 'order #02',
    headline: 'Cars, cats, coffee & soft playlists keeping me grounded.',
    items: [
      { label: 'Cars', note: 'my creative fuel', qty: '100%' },
      { label: 'Cats', note: 'my calm companions', qty: 'x1' },
      { label: 'Coffee', note: 'my energy boost', qty: 'x2' },
      { label: 'Music', note: 'relaxing work backdrop', qty: 'on repeat' },
    ],
    totalLabel: 'TOTAL · good vibes',
    totalValue: '100%',
    footerNote: 'off duty · come again soon',
  },
};

const BARCODE_WIDTHS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 2, 1, 1, 3, 1, 2, 1, 2, 1, 3, 2, 1, 2, 1, 1, 3, 1, 2,
];

export function AboutReceipt() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.22 });
  const [mode, setMode] = useState<ReceiptMode>('work');
  const [printTrigger, setPrintTrigger] = useState(0);
  const prefersReduced = useReducedMotion();

  const content = RECEIPT_DATA[mode];

  const handleModeSelect = (nextMode: ReceiptMode) => {
    if (nextMode === mode) return;
    setMode(nextMode);
    if (nextMode === 'off-duty') {
      setPrintTrigger((prev) => prev + 1);
    }
  };

  return (
    <div
      ref={containerRef}
      data-testid="about-receipt"
      data-receipt-mode={mode}
      data-receipt-visible={isInView ? 'true' : 'false'}
      data-print-trigger={printTrigger}
      className="relative w-full max-w-[370px] mx-auto lg:mx-0 lg:ml-auto pt-2 lg:-rotate-[1.4deg] hover:rotate-0 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
    >
      {/* Thermal Printer Slot Bar (Fixed Frame the Paper Feeds Out Of) */}
      <div
        aria-hidden="true"
        className="relative z-20 mx-auto w-[98%] h-3.5 rounded-full border-2 border-[#220DA2]/50 dark:border-[#8F9CFF]/60 bg-[#E9ECFC] dark:bg-[#090A14] shadow-inner"
      />

      {/* Clipped Paper Chute: Paper Prints Downward Only When Scrolled In & On Off-Duty */}
      <div className="relative z-10 -mt-1.5 overflow-hidden px-2 pb-5 min-h-[455px]">
        <AnimatePresence mode="wait">
          {isInView && (
            <motion.div
              key={`${mode}-${printTrigger}`}
              initial={prefersReduced ? false : { y: '-102%', opacity: 0.45 }}
              animate={{ y: 0, opacity: 1 }}
              exit={
                prefersReduced
                  ? undefined
                  : { y: '-18%', opacity: 0, transition: { duration: 0.18, ease: 'easeIn' } }
              }
              transition={{
                duration: mode === 'off-duty' ? 0.72 : 0.85,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="mx-auto w-[94%]"
            >
              <div className="bg-[#FAFBFD] dark:bg-[#191C36] border-x border-t border-[#D5DAF4] dark:border-[#2A2E54] px-5 sm:px-6 pt-5 pb-5 shadow-xl shadow-[#220DA2]/[0.08] dark:shadow-black/35">
                {/* Receipt Header */}
                <div className="text-center">
                  <p className="font-mono text-[11px] font-medium tracking-[0.2em] uppercase text-[#141232] dark:text-[#F3F5FF]">
                    JULIANA OLAÑO · JO
                  </p>
                  <p className="mt-1 font-mono text-[10px] text-[#4D4F75] dark:text-[#A6ABD1] tabular-nums">
                    student studio · {content.orderNumber}
                  </p>
                </div>

                {/* Interactive Work Mode / Off Duty Pill Toggle */}
                <div
                  role="group"
                  aria-label="Receipt mode"
                  className="mt-4 flex items-center justify-center gap-2"
                >
                  {(['work', 'off-duty'] as const).map((option) => {
                    const isActive = mode === option;
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => handleModeSelect(option)}
                        aria-pressed={isActive}
                        className={`min-h-[30px] px-3.5 py-1 text-[11px] font-mono rounded-full border transition-all duration-200 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] ${
                          isActive
                            ? 'bg-[#141232] dark:bg-[#8F9CFF] text-white dark:text-[#0D0E1D] border-[#141232] dark:border-[#8F9CFF] font-medium'
                            : 'bg-transparent text-[#4D4F75] dark:text-[#A6ABD1] border-[#D5DAF4] dark:border-[#343A6B] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#141232] dark:hover:text-[#F3F5FF]'
                        }`}
                      >
                        {option === 'work' ? 'Work Mode' : 'Off Duty'}
                      </button>
                    );
                  })}
                </div>

                {/* Receipt Headline */}
                <div className="mt-4 border-t border-dashed border-[#D5DAF4] dark:border-[#2A2E54] pt-4">
                  <p className="font-display-playful text-[20px] sm:text-[21px] font-medium leading-[1.2] tracking-[-0.015em] text-[#141232] dark:text-[#F3F5FF]">
                    {content.headline}
                  </p>
                </div>

                {/* Dotted Receipt Line Items */}
                <ul className="mt-4 pt-3.5 border-t border-dashed border-[#D5DAF4] dark:border-[#2A2E54] space-y-2.5">
                  {content.items.map((item) => (
                    <li key={item.label} className="font-mono text-[11px] leading-snug">
                      <div className="flex items-baseline gap-2">
                        <span className="font-medium text-[#141232] dark:text-[#F3F5FF] shrink-0">
                          {item.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="flex-1 border-b border-dotted border-[#220DA2]/25 dark:border-[#8F9CFF]/30 translate-y-[-3px]"
                        />
                        <span className="text-[#220DA2] dark:text-[#8F9CFF] tabular-nums shrink-0">
                          {item.qty}
                        </span>
                      </div>
                      <p className="text-[10px] text-[#4D4F75] dark:text-[#A6ABD1] mt-0.5">
                        {item.note}
                      </p>
                    </li>
                  ))}
                </ul>

                {/* Total Line */}
                <div className="mt-4 pt-3 border-t border-dashed border-[#D5DAF4] dark:border-[#2A2E54] flex items-baseline justify-between font-mono text-xs font-semibold text-[#141232] dark:text-[#F3F5FF]">
                  <span>{content.totalLabel}</span>
                  <span className="text-[#220DA2] dark:text-[#8F9CFF] tabular-nums">
                    {content.totalValue}
                  </span>
                </div>

                {/* Footer Note & Minimalist Barcode */}
                <div className="mt-4 pt-3 border-t border-dashed border-[#D5DAF4] dark:border-[#2A2E54] text-center">
                  <p className="font-mono text-[10px] text-[#4D4F75] dark:text-[#A6ABD1] tracking-wide">
                    {content.footerNote}
                  </p>

                  <div
                    aria-hidden="true"
                    className="mt-3 flex items-stretch justify-center gap-[2px] h-8 opacity-90"
                  >
                    {BARCODE_WIDTHS.map((w, idx) => (
                      <span
                        key={idx}
                        style={{ width: `${w}px` }}
                        className="bg-[#141232] dark:bg-[#F3F5FF] rounded-[0.5px]"
                      />
                    ))}
                  </div>
                </div>
              </div>

              {/* Crisp Jagged Serrated Paper Bottom Edge */}
              <svg
                aria-hidden="true"
                viewBox="0 0 320 12"
                preserveAspectRatio="none"
                className="block w-full h-3 text-[#FAFBFD] dark:text-[#191C36] drop-shadow-[0_4px_4px_rgba(34,13,162,0.08)]"
              >
                <path
                  d="M0 0 H320 V2 L312 11 L304 2 L296 11 L288 2 L280 11 L272 2 L264 11 L256 2 L248 11 L240 2 L232 11 L224 2 L216 11 L208 2 L200 11 L192 2 L184 11 L176 2 L168 11 L160 2 L152 11 L144 2 L136 11 L128 2 L120 11 L112 2 L104 11 L96 2 L88 11 L80 2 L72 11 L64 2 L56 11 L48 2 L40 11 L32 2 L24 11 L16 2 L8 11 L0 2 Z"
                  fill="currentColor"
                />
              </svg>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
