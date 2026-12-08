import { useState } from 'react';
import { Instagram, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import type { IntroPhase, ThemeMode } from '../utils/portfolioLogic';

export type NavSectionId = 'home' | 'works' | 'skills' | 'certificates' | 'about' | 'contact';

interface NavbarProps {
  introPhase: IntroPhase;
  activeSection: NavSectionId;
  theme: ThemeMode;
  onNavigate: (section: NavSectionId) => void;
  onReplayIntro: () => void;
  onToggleTheme: () => void;
}

const NAV_LINKS: { id: Extract<NavSectionId, 'works' | 'about' | 'contact'>; label: string }[] = [
  { id: 'works', label: 'Work' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({
  introPhase,
  activeSection,
  theme,
  onNavigate,
  onReplayIntro,
  onToggleTheme,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const logoSettled = introPhase === 'settled';

  const handleNavClick = (section: NavSectionId) => {
    setMobileMenuOpen(false);
    onNavigate(section);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-colors duration-300 ${
        logoSettled
          ? 'bg-[#F3F5FF]/90 dark:bg-[#0D0E1D]/90 backdrop-blur-md border-b border-[#D5DAF4]/80 dark:border-[#2A2E54]/80'
          : 'bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-6 sm:gap-8">
        {/* Zone 1: Clickable JO Logo (Juliana Olaño — replays logo intro on click) */}
        <button
          type="button"
          onClick={() => {
            setMobileMenuOpen(false);
            onReplayIntro();
          }}
          title="Replay logo intro"
          aria-label="JO — Juliana Olaño (Click to replay logo intro)"
          data-testid="navbar-jo-logo"
          className="group inline-flex items-center gap-[3px] py-1.5 pr-2 shrink-0 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] focus-visible:ring-offset-2 focus-visible:ring-offset-[#F3F5FF] dark:focus-visible:ring-offset-[#0D0E1D] rounded-md"
        >
          <span
            id="jo-anchor-j"
            data-testid="permanent-jo-j"
            className={`inline-flex items-center justify-center h-[28px] sm:h-[31px] aspect-[108/139] transition-opacity duration-200 ${
              logoSettled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src="/assets/logo/glyph-j.png"
              alt="J"
              draggable={false}
              className="w-full h-full object-contain select-none dark:brightness-0 dark:invert transition-[filter] duration-200"
            />
          </span>
          <span
            id="jo-anchor-o"
            data-testid="permanent-jo-o"
            className={`inline-flex items-center justify-center h-[32px] sm:h-[35px] aspect-square translate-y-[1px] transition-opacity duration-200 ${
              logoSettled ? 'opacity-100' : 'opacity-0'
            }`}
          >
            <img
              src="/assets/logo/glyph-wheel-o.png"
              alt="O steering wheel"
              draggable={false}
              className="w-full h-full object-contain select-none dark:grayscale dark:invert dark:brightness-125 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-rotate-[24deg]"
            />
          </span>
        </button>

        {/* Zone 2: Clean Work / About / Contact Navigation Buttons */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex items-center gap-2 transition-opacity duration-500 ${
            logoSettled ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              activeSection === link.id ||
              (link.id === 'works' && activeSection === 'skills');
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleNavClick(link.id);
                }}
                aria-current={isActive ? 'page' : undefined}
                className={`inline-flex items-center justify-center min-h-[38px] px-4 py-1.5 text-sm font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF] ${
                  isActive
                    ? 'bg-white dark:bg-[#1B1E3B] text-[#220DA2] dark:text-[#F3F5FF] border border-[#D5DAF4] dark:border-[#343A6B]'
                    : 'text-[#4D4F75] dark:text-[#A6ABD1] border border-transparent hover:text-[#141232] dark:hover:text-[#F3F5FF] hover:bg-white/60 dark:hover:bg-[#15172E]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Side Contact Icons (Email + Instagram) & Light/Dark Theme Toggle */}
        <div
          className={`flex items-center gap-1.5 sm:gap-2 shrink-0 transition-opacity duration-500 ${
            logoSettled ? 'opacity-100' : 'opacity-0 pointer-events-none'
          }`}
        >
          <a
            href="mailto:julianalouise1819@gmail.com"
            aria-label="Email Juliana Olaño"
            title="Email: julianalouise1819@gmail.com"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] hover:bg-white/80 dark:hover:bg-[#15172E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
          >
            <Mail className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>

          <a
            href="https://instagram.com/lowesticated"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Visit Juliana Olaño on Instagram (@lowesticated)"
            title="Instagram: @lowesticated"
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg text-[#4D4F75] dark:text-[#A6ABD1] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] hover:bg-white/80 dark:hover:bg-[#15172E] transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
          >
            <Instagram className="w-[18px] h-[18px]" aria-hidden="true" />
          </a>

          <span
            aria-hidden="true"
            className="mx-1 h-4 w-px bg-[#D5DAF4] dark:bg-[#2A2E54]"
          />

          <button
            type="button"
            onClick={onToggleTheme}
            data-testid="theme-toggle"
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            aria-pressed={theme === 'dark'}
            title={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-[#D5DAF4] dark:border-[#2A2E54] bg-white/80 dark:bg-[#15172E] text-[#141232] dark:text-[#F3F5FF] hover:border-[#220DA2] dark:hover:border-[#8F9CFF] hover:text-[#220DA2] dark:hover:text-[#8F9CFF] transition-colors duration-150 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
          >
            {theme === 'dark' ? (
              <Sun className="w-4 h-4 text-[#8F9CFF]" aria-hidden="true" />
            ) : (
              <Moon className="w-4 h-4 text-[#220DA2]" aria-hidden="true" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((open) => !open)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg text-[#141232] dark:text-[#F3F5FF] hover:bg-[#E9ECFC] dark:hover:bg-[#1D203D] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#220DA2] dark:focus-visible:ring-[#8F9CFF]"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Panel */}
      {mobileMenuOpen && logoSettled && (
        <nav
          id="mobile-nav-panel"
          aria-label="Mobile navigation"
          className="md:hidden bg-[#F3F5FF] dark:bg-[#0D0E1D] border-b border-[#D5DAF4] dark:border-[#2A2E54] px-5 pb-5 pt-2"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const isActive =
                activeSection === link.id ||
                (link.id === 'works' && activeSection === 'skills');
              return (
                <a
                  key={link.id}
                  href={`#${link.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(link.id);
                  }}
                  aria-current={isActive ? 'page' : undefined}
                  className={`flex items-center justify-between min-h-[44px] px-3 rounded-lg text-base font-medium transition-colors ${
                    isActive
                      ? 'bg-[#E9ECFC] dark:bg-[#1D203D] text-[#220DA2] dark:text-[#8F9CFF]'
                      : 'text-[#141232] dark:text-[#F3F5FF] hover:bg-[#E9ECFC]/60 dark:hover:bg-[#15172E]'
                  }`}
                >
                  <span>{link.label}</span>
                  {isActive && (
                    <span className="text-xs font-mono text-[#220DA2] dark:text-[#8F9CFF]">
                      Current
                    </span>
                  )}
                </a>
              );
            })}
          </div>
        </nav>
      )}
    </header>
  );
}
