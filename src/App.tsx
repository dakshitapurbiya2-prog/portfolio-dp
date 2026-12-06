import { useEffect, useState } from 'react';
import { ArchitecturalDivider } from './components/ArchitecturalDivider';
import { ArchitecturalPortal } from './components/ArchitecturalPortal';
import { AtelierCursorAura } from './components/AtelierCursorAura';
import { BeyondScreenSection } from './components/BeyondScreenSection';
import { ChapterRail } from './components/ChapterRail';
import { CodingJourneySection } from './components/CodingJourneySection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { EducationAchievementsSection } from './components/EducationAchievementsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { RecruiterBriefModal } from './components/RecruiterBriefModal';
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
  const [commandOpen, setCommandOpen] = useState<boolean>(false);
  const [briefOpen, setBriefOpen] = useState<boolean>(false);

  useEffect(() => {
    const onGlobalKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setCommandOpen((prev) => !prev);
      }
    };

    document.addEventListener('keydown', onGlobalKeyDown);
    return () => document.removeEventListener('keydown', onGlobalKeyDown);
  }, []);

  useEffect(() => {
    const hasOpenOverlay =
      portalOpen || commandOpen || briefOpen || inspectedProjectId !== null;
    document.body.style.overflow = hasOpenOverlay ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [portalOpen, commandOpen, briefOpen, inspectedProjectId]);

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
    <div className="relative min-h-screen bg-atelier text-ink transition-colors duration-300">
      <div
        aria-hidden="true"
        className="atelier-grain pointer-events-none fixed inset-0 z-10"
      />
      <AtelierCursorAura />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:bg-bronze focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-atelier"
      >
        Skip to content
      </a>

      <ArchitecturalPortal open={portalOpen} onEnter={dismissPortal} />

      <CommandPalette
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'atelier' ? 'ivory' : 'atelier'))
        }
        onReplayPortal={() => setPortalOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
        onInspectProject={setInspectedProjectId}
      />

      <RecruiterBriefModal open={briefOpen} onClose={() => setBriefOpen(false)} />

      <Navbar
        theme={theme}
        onToggleTheme={() =>
          setTheme((prev) => (prev === 'atelier' ? 'ivory' : 'atelier'))
        }
        onReplayPortal={() => setPortalOpen(true)}
        onOpenCommand={() => setCommandOpen(true)}
        onOpenBrief={() => setBriefOpen(true)}
      />

      <ChapterRail />

      <main id="main-content" className="relative z-10">
        <Hero />
        <ArchitecturalDivider
          items={[
            'Vision-Language AI',
            'Multilingual NLP',
            'Geospatial Telemetry',
            'Document Intelligence',
            'B.Tech CSE (AI & ML)',
            'Modern Digital Atelier',
          ]}
        />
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
