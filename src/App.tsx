import { useEffect, useState } from 'react';
import { ArchitecturalPortal } from './components/ArchitecturalPortal';
import { BeyondScreenSection } from './components/BeyondScreenSection';
import { CodingJourneySection } from './components/CodingJourneySection';
import { ContactSection } from './components/ContactSection';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { TechnicalWorldSection } from './components/TechnicalWorldSection';
import type { ThemeVariant } from './data/portfolio';

const THEME_STORAGE_KEY = 'dp-atelier-theme';
const PORTAL_SESSION_KEY = 'dp-atelier-portal-seen';

export function App() {
  const [theme, setTheme] = useState<ThemeVariant>(() => {
    if (typeof window === 'undefined') return 'atelier';
    const saved = window.localStorage.getItem(THEME_STORAGE_KEY) as ThemeVariant | null;
    if (saved === 'atelier' || saved === 'ivory') {
      return saved;
    }
    return 'atelier';
  });

  const [portalOpen, setPortalOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return true;
    if (window.location.hash && window.location.hash !== '#top') return false;
    try {
      return window.sessionStorage.getItem(PORTAL_SESSION_KEY) !== '1';
    } catch {
      return true;
    }
  });

  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute('content', theme === 'ivory' ? '#F4EFE6' : '#0B0E14');
    }
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage errors
    }
  }, [theme]);

  const dismissPortal = () => {
    setPortalOpen(false);
    try {
      window.sessionStorage.setItem(PORTAL_SESSION_KEY, '1');
    } catch {
      // Ignore storage errors
    }
  };

  const handleSelectProjectFromSkill = (projectId: string) => {
    const el = document.getElementById(`project-${projectId}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setInspectedProjectId(projectId);
  };

  return (
    <div className="min-h-screen bg-atelier text-ink transition-colors duration-300">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-bronze focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-atelier"
      >
        Skip to content
      </a>

      <ArchitecturalPortal open={portalOpen} onEnter={dismissPortal} />

      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'atelier' ? 'ivory' : 'atelier'))
        }
        onReplayPortal={() => setPortalOpen(true)}
      />

      <main id="main-content">
        <Hero />
        <ProjectsSection
          inspectedProjectId={inspectedProjectId}
          onInspectProject={setInspectedProjectId}
        />
        <TechnicalWorldSection
          onSelectProjectFromSkill={handleSelectProjectFromSkill}
        />
        <CodingJourneySection />
        <BeyondScreenSection />
        <EducationAchievementsSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
