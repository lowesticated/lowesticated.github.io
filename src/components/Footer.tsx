import { ArrowUp } from 'lucide-react';

interface FooterProps {
  onBackToTop: () => void;
}

export function Footer({ onBackToTop }: FooterProps) {
  return (
    <footer className="border-t border-[#D5DAF4] dark:border-[#2A2E54] bg-white dark:bg-[#15172E] px-5 sm:px-8 py-8 transition-colors duration-200">
      <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <p className="text-xs sm:text-sm text-[#4D4F75] dark:text-[#A6ABD1]">
          Juliana Olaño &copy; 2026. All rights reserved.
        </p>

        <button
          type="button"
          onClick={onBackToTop}
          className="group inline-flex items-center gap-1.5 py-1 text-xs sm:text-sm font-medium text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] rounded-xs"
        >
          <span>Back to top</span>
          <ArrowUp
            className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </button>
      </div>
    </footer>
  );
}
