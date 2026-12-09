interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-[#D5DAF4] dark:border-[#2A2E54] bg-white dark:bg-[#15172E] px-5 sm:px-8 py-7 transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#4D4F75] dark:text-[#A6ABD1]">
          Juliana Olaño &copy; 2026. All rights reserved.
        </p>

        <div className="relative flex items-center">
          <button
            type="button"
            onClick={onBackToTop}
            data-testid="back-to-top-wheel"
            aria-label="Back to top"
            aria-describedby="back-to-top-tooltip"
            className="group relative inline-flex items-center justify-center w-14 h-14 sm:w-15 sm:h-15 rounded-full shrink-0 cursor-pointer bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[#15172E]"
          >
            <span
              id="back-to-top-tooltip"
              role="tooltip"
              data-testid="back-to-top-tooltip"
              className="pointer-events-none absolute bottom-full right-0 mb-2.5 whitespace-nowrap rounded-lg bg-[#16132E] dark:bg-[#E8ECFF] px-3 py-1.5 text-xs font-medium tracking-wide text-white dark:text-[#15172E] shadow-lg opacity-0 translate-y-1.5 group-hover:opacity-100 group-hover:translate-y-0 group-focus-visible:opacity-100 group-focus-visible:translate-y-0 transition-all duration-200 ease-out"
            >
              Back to top &uarr;
              <span
                aria-hidden="true"
                className="absolute top-full right-[23px] sm:right-[25px] -mt-px border-[5px] border-transparent border-t-[#16132E] dark:border-t-[#E8ECFF]"
              />
            </span>

            <img
              src="/assets/logo/glyph-wheel-o.png"
              alt=""
              aria-hidden="true"
              draggable={false}
              className="w-12 h-12 sm:w-14 sm:h-14 object-contain select-none dark:grayscale dark:invert dark:brightness-125 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[36deg] group-hover:scale-108 group-active:rotate-[12deg]"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
