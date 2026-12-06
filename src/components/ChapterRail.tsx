import { useEffect, useState } from 'react';

const CHAPTERS = [
  { id: 'top', code: '00', label: 'Studio' },
  { id: 'projects', code: '01', label: 'Projects' },
  { id: 'technical-world', code: '02', label: 'Stack' },
  { id: 'coding-journey', code: '03', label: 'Code' },
  { id: 'beyond-screen', code: '04', label: 'Stage' },
  { id: 'education', code: '05', label: 'Academics' },
  { id: 'contact', code: '06', label: 'Contact' },
];

export function ChapterRail() {
  const [activeId, setActiveId] = useState<string>('top');
  const [scrollPct, setScrollPct] = useState<number>(0);

  useEffect(() => {
    const updateScroll = () => {
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      if (maxScroll <= 0) {
        setScrollPct(0);
        return;
      }
      setScrollPct(Math.min(100, Math.max(0, Math.round((window.scrollY / maxScroll) * 100))));
    };

    window.addEventListener('scroll', updateScroll, { passive: true });
    updateScroll();
    return () => window.removeEventListener('scroll', updateScroll);
  }, []);

  useEffect(() => {
    const targets = CHAPTERS.map((c) => document.getElementById(c.id)).filter(
      (el): el is HTMLElement => el !== null
    );
    if (targets.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.find((entry) => entry.isIntersecting);
        if (visible?.target.id) {
          setActiveId(visible.target.id);
        }
      },
      { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      aria-label="Architectural chapter index"
      className="fixed right-5 top-1/2 z-30 hidden -translate-y-1/2 flex-col items-end gap-2.5 2xl:flex"
    >
      <div className="mb-1 font-mono text-[10px] tracking-[0.14em] text-muted">
        {scrollPct}%
      </div>

      <div className="relative flex flex-col items-end gap-2 border-r border-border pr-3">
        {/* Live bronze reading progress hairline */}
        <div
          aria-hidden="true"
          className="absolute right-[-1px] top-0 w-[2px] bg-bronze transition-all duration-150"
          style={{ height: `${scrollPct}%` }}
        />

        {CHAPTERS.map((chapter) => {
          const isActive = activeId === chapter.id;
          return (
            <a
              key={chapter.id}
              href={`#${chapter.id}`}
              className={`group flex items-center gap-2 font-mono text-[10px] transition-colors ${
                isActive ? 'text-bronze' : 'text-muted hover:text-ink'
              }`}
            >
              <span
                className={`transition-opacity ${
                  isActive ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
                }`}
              >
                {chapter.label}
              </span>
              <span>{chapter.code}</span>
            </a>
          );
        })}
      </div>
    </aside>
  );
}
