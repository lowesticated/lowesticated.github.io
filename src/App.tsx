/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useCallback, useEffect, useMemo, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CertificatesSection } from './components/CertificatesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { IntroLogoStage } from './components/IntroLogoStage';
import { Navbar, type NavSectionId } from './components/Navbar';
import { ProjectDetailModal } from './components/ProjectDetailModal';
import { SideSectionNav } from './components/SideSectionNav';
import { SkillsSection } from './components/SkillsSection';
import { WorksSection } from './components/WorksSection';
import { PORTFOLIO_PROJECTS } from './data/projects';
import {
  filterProjects,
  getAdjacentProjectId,
  toggleThemeMode,
  type IntroPhase,
  type ProjectCategory,
  type ProjectItem,
  type ThemeMode,
} from './utils/portfolioLogic';

const THEME_STORAGE_KEY = 'jo-portfolio-theme';

function shouldSkipIntroOnLoad(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('autostart') === '1';
}

function getInitialTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'dark' || saved === 'light') {
      return saved;
    }
  } catch {
    // Ignore storage access errors
  }
  return 'light';
}

export default function App() {
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [introPhase, setIntroPhase] = useState<IntroPhase>(() =>
    shouldSkipIntroOnLoad() ? 'settled' : 'initial'
  );
  const [introRunKey, setIntroRunKey] = useState(0);
  const [activeSection, setActiveSection] = useState<NavSectionId>('home');
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null);

  // Sync Tailwind dark class on <html> and persist preference
  useEffect(() => {
    const root = document.documentElement;
    root.classList.toggle('dark', theme === 'dark');
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  const visibleProjects = useMemo(
    () => filterProjects(PORTFOLIO_PROJECTS, activeCategory),
    [activeCategory]
  );

  const selectedProject: ProjectItem | null = useMemo(() => {
    if (!selectedProjectId) return null;
    return PORTFOLIO_PROJECTS.find((p) => p.id === selectedProjectId) ?? null;
  }, [selectedProjectId]);

  const modalPool = useMemo(() => {
    if (!selectedProject) return visibleProjects;
    const inVisible = visibleProjects.some((p) => p.id === selectedProject.id);
    return inVisible ? visibleProjects : PORTFOLIO_PROJECTS;
  }, [selectedProject, visibleProjects]);

  const selectedIndex = useMemo(() => {
    if (!selectedProject) return 0;
    const idx = modalPool.findIndex((p) => p.id === selectedProject.id);
    return idx >= 0 ? idx : 0;
  }, [modalPool, selectedProject]);

  // Lock scroll while the intro animation runs
  useEffect(() => {
    if (introPhase === 'settled') return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [introPhase]);

  // Track active navigation section smoothly on scroll
  useEffect(() => {
    const sectionIds: NavSectionId[] = [
      'home',
      'works',
      'skills',
      'certificates',
      'about',
      'contact',
    ];

    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 180;
      let current: NavSectionId = 'home';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el && el.offsetTop <= scrollMarker) {
          current = id;
        }
      }

      if (
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - 24
      ) {
        current = 'contact';
      }

      setActiveSection(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    return () => window.removeEventListener('scroll', updateActiveSection);
  }, []);

  const handleNavigate = useCallback((section: NavSectionId) => {
    setActiveSection(section);
    const target = document.getElementById(section);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleBackToTop = useCallback(() => {
    setActiveSection('home');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleReplayIntro = useCallback(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setActiveSection('home');
    setSelectedProjectId(null);
    setIntroRunKey((prev) => prev + 1);
    setIntroPhase('initial');
  }, []);

  const handleToggleTheme = useCallback(() => {
    setTheme((prev) => toggleThemeMode(prev));
  }, []);

  const handleModalNavigate = useCallback(
    (direction: 'prev' | 'next') => {
      if (!selectedProjectId) return;
      const nextId = getAdjacentProjectId(modalPool, selectedProjectId, direction);
      if (nextId) {
        setSelectedProjectId(nextId);
      }
    },
    [modalPool, selectedProjectId]
  );

  return (
    <div
      data-app-intro={introPhase}
      data-theme={theme}
      className="min-h-screen bg-[#F3F5FF] dark:bg-[#0D0E1D] text-[#141232] dark:text-[#F3F5FF] flex flex-col overflow-x-clip transition-colors duration-200"
    >
      {/* Animated wordmark -> Steering Wheel O -> JO upper-left logo intro */}
      {introPhase !== 'settled' && (
        <IntroLogoStage
          key={introRunKey}
          phase={introPhase}
          onPhaseChange={setIntroPhase}
          onSkip={() => setIntroPhase('settled')}
        />
      )}

      {/* Persistent Upper-Left Clickable JO Logo, Navigation & Light/Dark Toggle */}
      <Navbar
        introPhase={introPhase}
        activeSection={activeSection}
        theme={theme}
        onNavigate={handleNavigate}
        onReplayIntro={handleReplayIntro}
        onToggleTheme={handleToggleTheme}
      />

      {/* Right-Edge Vertical Section Slider/Indicator */}
      <SideSectionNav
        introPhase={introPhase}
        activeSection={activeSection}
        onNavigate={handleNavigate}
      />

      {/* Main Portfolio Content */}
      <main
        className={`flex-1 transition-opacity duration-500 ${
          introPhase === 'settled' || introPhase === 'extracting'
            ? 'opacity-100'
            : 'opacity-0'
        }`}
      >
        <HeroSection
          onExploreWorks={() => handleNavigate('works')}
          onExploreSkills={() => handleNavigate('skills')}
        />

        <WorksSection
          projects={PORTFOLIO_PROJECTS}
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onSelectProject={(project) => setSelectedProjectId(project.id)}
        />

        <SkillsSection
          onOpenBloomHub={() => setSelectedProjectId('bloomhub-system')}
        />

        <CertificatesSection />

        <AboutSection />

        <ContactSection />
      </main>

      <Footer onBackToTop={handleBackToTop} />

      {/* Open Project Detail & Multi-Visual Gallery Modal */}
      <ProjectDetailModal
        project={selectedProject}
        totalCount={modalPool.length}
        currentIndex={selectedIndex}
        onClose={() => setSelectedProjectId(null)}
        onNavigate={handleModalNavigate}
      />
    </div>
  );
}
