import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

interface ArchitecturalPortalProps {
  open: boolean;
  onEnter: () => void;
}

export function ArchitecturalPortal({ open, onEnter }: ArchitecturalPortalProps) {
  const { portal } = PORTFOLIO_DATA;
  const [opening, setOpening] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    if (!open) {
      setOpening(false);
      return;
    }

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onEnter();
      }
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [open, onEnter]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId = 0;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const motes = Array.from({ length: 34 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      r: 0.7 + (idx % 3) * 0.55,
      vy: 0.00018 + (idx % 5) * 0.00005,
      vx: ((idx % 2 === 0 ? 1 : -1) * (0.00004 + (idx % 4) * 0.00002)),
      alpha: 0.16 + (idx % 4) * 0.11,
      steel: idx % 5 === 0,
    }));

    const draw = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      for (const m of motes) {
        m.y -= m.vy;
        m.x += m.vx;
        if (m.y < -0.02) m.y = 1.02;
        if (m.x < -0.02) m.x = 1.02;
        if (m.x > 1.02) m.x = -0.02;

        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.steel
          ? `rgba(110, 143, 166, ${m.alpha})`
          : `rgba(222, 192, 154, ${m.alpha})`;
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(draw);
    };

    rafId = window.requestAnimationFrame(draw);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [open]);

  if (!open) return null;

  const triggerDoorway = () => {
    if (opening) return;
    setOpening(true);
    window.setTimeout(() => {
      onEnter();
    }, 820);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: nx * 16, y: ny * 12 });
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural introduction portal"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#070A10] text-[#F4EFE6] transition-opacity duration-500 ${
        opening ? 'pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Atmospheric Bronze Dust Motes */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          opening ? 'opacity-0' : 'opacity-100'
        }`}
      />
      {/* Atmospheric Bronze & Steel Lighting */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 44%, rgba(200,162,122,0.18) 0%, rgba(110,143,166,0.07) 38%, rgba(7,10,16,0.96) 72%)',
        }}
        aria-hidden="true"
      />

      {/* Subtle Architectural Floor Grid */}
      <div
        className="atelier-grid pointer-events-none absolute inset-0 opacity-25"
        aria-hidden="true"
      />

      {/* Parting Metallic Doorway Panels */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#C8A27A]/35 bg-[#090D15]/95 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-12 right-4 w-px bg-gradient-to-b from-transparent via-[#C8A27A]/40 to-transparent" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#C8A27A]/35 bg-[#090D15]/95 transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-12 left-4 w-px bg-gradient-to-b from-transparent via-[#C8A27A]/40 to-transparent" />
      </div>

      {/* Top Navigation Bar inside Portal */}
      <div
        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 transition-opacity duration-300 sm:px-10 ${
          opening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <AtelierMonogram size="sm" />
          <span className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#C8A27A]">
            Digital Atelier
          </span>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="rounded-full border border-[#293142] bg-[#111621]/90 px-4 py-1.5 font-mono text-xs text-[#D4CEC4] transition-colors hover:border-[#C8A27A]/60 hover:text-[#F4EFE6]"
        >
          {portal.skipLabel}
        </button>
      </div>

      {/* Futuristic Heritage-Modern Archway SVG */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 flex items-center justify-center transition-all duration-700 ${
          opening ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`}
        style={{
          transform: opening
            ? 'scale(1.25)'
            : `translate3d(${offset.x * 0.45}px, ${offset.y * 0.45}px, 0)`,
        }}
      >
        <svg
          viewBox="0 0 640 760"
          className="animate-float-arch h-[84vh] max-h-[720px] w-auto max-w-[94vw]"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <defs>
            <linearGradient id="bronzeArch" x1="320" y1="40" x2="320" y2="720" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#DEC09A" stopOpacity="0.95" />
              <stop offset="50%" stopColor="#C8A27A" stopOpacity="0.55" />
              <stop offset="100%" stopColor="#6E8FA6" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="steelArch" x1="320" y1="80" x2="320" y2="700" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#6E8FA6" stopOpacity="0.7" />
              <stop offset="100%" stopColor="#293142" stopOpacity="0.15" />
            </linearGradient>
          </defs>

          {/* Outer Architectural Portal Frame */}
          <rect x="64" y="42" width="512" height="676" rx="12" stroke="url(#steelArch)" strokeWidth="1" />
          <line x1="64" y1="680" x2="576" y2="680" stroke="#C8A27A" strokeOpacity="0.28" strokeWidth="1" />

          {/* Outer Indian-inspired Cusped Arch */}
          <path
            d="M116 680V310C116 232 162 178 212 150C244 132 280 102 320 72C360 102 396 132 428 150C478 178 524 232 524 310V680"
            stroke="url(#bronzeArch)"
            strokeWidth="1.75"
          />

          {/* Secondary Recessed Arch */}
          <path
            d="M152 680V322C152 254 192 206 238 182C266 167 294 142 320 116C346 142 374 167 402 182C448 206 488 254 488 322V680"
            stroke="url(#bronzeArch)"
            strokeWidth="1.15"
            strokeOpacity="0.75"
          />

          {/* Inner Telemetry Arch */}
          <path
            d="M192 680V336C192 280 226 238 264 218C286 206 304 186 320 164C336 186 354 206 376 218C414 238 448 280 448 336V680"
            stroke="url(#steelArch)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />

          {/* Subtle Keystone & Horizon Axis */}
          <circle cx="320" cy="72" r="4" fill="#DEC09A" fillOpacity="0.85" />
          <circle cx="320" cy="116" r="2.5" fill="#6E8FA6" fillOpacity="0.8" />
          <line x1="92" y1="336" x2="152" y2="336" stroke="#C8A27A" strokeOpacity="0.35" strokeWidth="1" />
          <line x1="488" y1="336" x2="548" y2="336" stroke="#C8A27A" strokeOpacity="0.35" strokeWidth="1" />
        </svg>
      </div>

      {/* Centered Editorial Copy & Portal CTA */}
      <div
        className={`relative z-10 mx-auto max-w-2xl px-6 text-center transition-all duration-500 ${
          opening ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
        }`}
        style={{
          transform: opening
            ? 'scale(0.95)'
            : `translate3d(${-offset.x * 0.25}px, ${-offset.y * 0.25}px, 0)`,
        }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A27A]">
          {portal.eyebrow}
        </p>

        <p className="mt-6 font-serif text-2xl italic tracking-wide text-[#D4CEC4] sm:text-3xl">
          &ldquo;{portal.quote}&rdquo;
        </p>

        <h1 className="mt-6 font-serif text-4xl font-semibold tracking-[0.14em] text-[#F4EFE6] sm:text-6xl">
          {portal.name}
        </h1>

        <p className="mt-4 font-mono text-xs uppercase tracking-[0.18em] text-[#6E8FA6] sm:text-sm">
          {portal.subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={triggerDoorway}
            className="group inline-flex items-center gap-3 rounded-full border border-[#C8A27A]/70 bg-[#111621]/90 px-7 py-3.5 font-mono text-xs uppercase tracking-[0.18em] text-[#F4EFE6] shadow-bronze transition-all duration-300 hover:border-[#DEC09A] hover:bg-[#C8A27A] hover:text-[#0B0E14]"
          >
            <span>{portal.enterLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>
      </div>
    </div>
  );
}
