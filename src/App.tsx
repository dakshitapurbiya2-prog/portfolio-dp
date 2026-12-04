import { useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { CommandPalette } from './components/CommandPalette';
import { ContactSection } from './components/ContactSection';
import { EducationCertificationsSection } from './components/EducationCertificationsSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { LeadershipSection } from './components/LeadershipSection';
import { Navbar } from './components/Navbar';
import { ProblemSolvingSection } from './components/ProblemSolvingSection';
import { ProjectsSection } from './components/ProjectsSection';
import { SkillsSection } from './components/SkillsSection';
import type { ThemeVariant } from './data/portfolio';

const STORAGE_KEY = 'dp-portfolio-theme';

export function App() {
  const [theme, setTheme] = useState<ThemeVariant>(() => {
    if (typeof window === 'undefined') return 'obsidian';
    const saved = window.localStorage.getItem(STORAGE_KEY) as ThemeVariant | null;
    if (saved === 'obsidian' || saved === 'midnight' || saved === 'editorial') {
      return saved;
    }
    return 'obsidian';
  });

  const [paletteOpen, setPaletteOpen] = useState(false);
  const [inspectedProjectId, setInspectedProjectId] = useState<string | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    const metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute(
        'content',
        theme === 'editorial' ? '#F8F7F4' : theme === 'midnight' ? '#09090F' : '#07090E'
      );
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch {
      // Ignore storage failures
    }
  }, [theme]);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <div className="min-h-screen bg-paper text-ink transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:text-paper"
      >
        Skip to content
      </a>

      <Navbar
        theme={theme}
        onSelectTheme={setTheme}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <main id="main-content">
        <Hero />
        <AboutSection />
        <SkillsSection />
        <ProjectsSection
          inspectedProjectId={inspectedProjectId}
          onInspectProject={setInspectedProjectId}
        />
        <ProblemSolvingSection />
        <LeadershipSection />
        <EducationCertificationsSection />
        <ContactSection />
      </main>

      <Footer />

      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        theme={theme}
        onSelectTheme={setTheme}
        onInspectProject={(id) => {
          setInspectedProjectId(id);
          const el = document.getElementById(`project-${id}`);
          if (el) el.scrollIntoView({ behavior: 'smooth' });
        }}
      />
    </div>
  );
}

export default App;
