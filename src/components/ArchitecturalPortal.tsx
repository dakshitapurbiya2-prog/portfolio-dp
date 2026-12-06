import { useEffect, useRef, useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';
import { AtelierMonogram } from './AtelierMonogram';

interface ArchitecturalPortalProps {
  open: boolean;
  onEnter: () => void;
}

interface FilamentPoint {
  x: number;
  y: number;
  life: number;
}

export function ArchitecturalPortal({ open, onEnter }: ArchitecturalPortalProps) {
  const { portal } = PORTFOLIO_DATA;
  const [opening, setOpening] = useState(false);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const pointerRef = useRef({ nx: 0, ny: 0 });
  const trailRef = useRef<FilamentPoint[]>([]);
  const openingRef = useRef(false);

  useEffect(() => {
    openingRef.current = opening;
  }, [opening]);

  useEffect(() => {
    if (!open) {
      setOpening(false);
      openingRef.current = false;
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
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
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

    const motes = Array.from({ length: 42 }, (_, idx) => ({
      x: ((idx * 97) % 100) / 100,
      y: ((idx * 53) % 100) / 100,
      r: 0.7 + (idx % 3) * 0.55,
      vy: 0.00018 + (idx % 5) * 0.00005,
      vx: (idx % 2 === 0 ? 1 : -1) * (0.00004 + (idx % 4) * 0.00002),
      alpha: 0.16 + (idx % 4) * 0.11,
      steel: idx % 4 === 0,
    }));

    const drawCuspedArch = (
      cx: number,
      cy: number,
      halfW: number,
      height: number,
      stroke: string,
      lineWidth: number
    ) => {
      const base = cy + height * 0.52;
      const shoulder = cy - height * 0.06;
      const apex = cy - height * 0.5;

      ctx.beginPath();
      ctx.moveTo(cx - halfW, base);
      ctx.lineTo(cx - halfW, shoulder);
      ctx.bezierCurveTo(
        cx - halfW,
        cy - height * 0.28,
        cx - halfW * 0.42,
        cy - height * 0.36,
        cx,
        apex
      );
      ctx.bezierCurveTo(
        cx + halfW * 0.42,
        cy - height * 0.36,
        cx + halfW,
        cy - height * 0.28,
        cx + halfW,
        shoulder
      );
      ctx.lineTo(cx + halfW, base);
      ctx.strokeStyle = stroke;
      ctx.lineWidth = lineWidth;
      ctx.stroke();
    };

    let t = 0;
    let zoomProgress = 0;

    const renderFrame = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      ctx.clearRect(0, 0, w, h);

      if (!prefersReducedMotion) {
        t += 0.012;
      }
      if (openingRef.current) {
        zoomProgress = Math.min(1, zoomProgress + 0.036);
      } else {
        zoomProgress = 0;
      }

      const vx = w * 0.5 + pointerRef.current.nx * 46;
      const vy = h * 0.5 + pointerRef.current.ny * 28;

      // Subtle architectural perspective horizon lines converging at focal center
      ctx.strokeStyle = 'rgba(110, 143, 166, 0.11)';
      ctx.lineWidth = 0.75;
      for (const frac of [-0.45, -0.22, 0.22, 0.45]) {
        ctx.beginPath();
        ctx.moveTo(vx + frac * w * 1.4, h);
        ctx.lineTo(vx, vy + h * 0.05);
        ctx.stroke();
      }

      // 7 receding 3D cusped arches forming the corridor
      const archCount = 7;
      for (let i = 0; i < archCount; i++) {
        const depthPhase = ((i / archCount + (prefersReducedMotion ? 0 : t * 0.04)) % 1) + zoomProgress * 0.85;
        const clamped = Math.min(1.15, depthPhase);
        const scale = 0.26 + Math.pow(clamped, 1.35) * 0.92;
        const archW = Math.min(w * 0.42, 340) * scale;
        const archH = Math.min(h * 0.84, 680) * scale;
        const shiftX = (vx - w * 0.5) * (1 - clamped) * 1.1;
        const shiftY = (vy - h * 0.5) * (1 - clamped) * 0.9;
        const alpha = Math.max(0.06, Math.min(0.68, (1 - Math.abs(clamped - 0.65)) * 0.62));
        const isBronze = i % 2 === 0;

        drawCuspedArch(
          w * 0.5 + shiftX,
          h * 0.52 + shiftY,
          archW,
          archH,
          isBronze
            ? `rgba(200, 162, 122, ${alpha})`
            : `rgba(110, 143, 166, ${alpha * 0.7})`,
          scale > 0.6 ? 1.4 : 0.9
        );
      }

      // Drifting dust motes
      for (const m of motes) {
        if (!prefersReducedMotion) {
          m.y -= m.vy * (1 + zoomProgress * 4);
          m.x += m.vx;
          if (m.y < -0.02) m.y = 1.02;
          if (m.x < -0.02) m.x = 1.02;
          if (m.x > 1.02) m.x = -0.02;
        }
        ctx.beginPath();
        ctx.arc(m.x * w, m.y * h, m.r, 0, Math.PI * 2);
        ctx.fillStyle = m.steel
          ? `rgba(110, 143, 166, ${m.alpha})`
          : `rgba(226, 198, 158, ${m.alpha})`;
        ctx.fill();
      }

      // Delicate cursor-drawn astrolabe light filament
      const trail = trailRef.current;
      if (trail.length > 1) {
        for (let i = 1; i < trail.length; i++) {
          const prev = trail[i - 1];
          const curr = trail[i];
          ctx.beginPath();
          ctx.moveTo(prev.x, prev.y);
          ctx.lineTo(curr.x, curr.y);
          ctx.strokeStyle = `rgba(226, 198, 158, ${curr.life * 0.35})`;
          ctx.lineWidth = curr.life * 1.6;
          ctx.stroke();
        }
      }
      for (let i = trail.length - 1; i >= 0; i--) {
        trail[i].life -= 0.025;
        if (trail[i].life <= 0) trail.splice(i, 1);
      }

      if (!prefersReducedMotion || openingRef.current) {
        rafId = window.requestAnimationFrame(renderFrame);
      }
    };

    renderFrame();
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
    }, 860);
  };

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const nx = (event.clientX - rect.left) / rect.width - 0.5;
    const ny = (event.clientY - rect.top) / rect.height - 0.5;
    pointerRef.current = { nx, ny };
    setOffset({ x: nx * 18, y: ny * 12 });
    trailRef.current.push({ x: event.clientX, y: event.clientY, life: 1 });
    if (trailRef.current.length > 26) trailRef.current.shift();
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Architectural introduction portal"
      onPointerMove={handlePointerMove}
      className={`fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#06090F] text-[#F4EFE6] transition-opacity duration-500 ${
        opening ? 'pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Ambient Radial Bronze Sanctum Glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle at 50% 48%, rgba(200,162,122,0.16) 0%, rgba(110,143,166,0.06) 36%, rgba(6,9,15,0.98) 74%)',
        }}
      />

      {/* 3D Perspective Colonnade Canvas */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
          opening ? 'opacity-80' : 'opacity-100'
        }`}
      />

      {/* Parting Brass-Edged Architectural Doors */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 left-0 w-1/2 border-r border-[#C8A27A]/40 bg-[#080B12]/90 backdrop-blur-[2px] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? '-translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-12 right-5 w-px bg-gradient-to-b from-transparent via-[#C8A27A]/50 to-transparent" />
        <div className="absolute right-8 top-1/2 h-24 w-1 -translate-y-1/2 border border-[#C8A27A]/45" />
      </div>
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute inset-y-0 right-0 w-1/2 border-l border-[#C8A27A]/40 bg-[#080B12]/90 backdrop-blur-[2px] transition-transform duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] ${
          opening ? 'translate-x-full' : 'translate-x-0'
        }`}
      >
        <div className="absolute inset-y-12 left-5 w-px bg-gradient-to-b from-transparent via-[#C8A27A]/50 to-transparent" />
        <div className="absolute left-8 top-1/2 h-24 w-1 -translate-y-1/2 border border-[#C8A27A]/45" />
      </div>

      {/* Portal Top Header */}
      <div
        className={`absolute inset-x-0 top-0 z-20 flex items-center justify-between px-6 py-5 transition-opacity duration-300 sm:px-10 ${
          opening ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="flex items-center gap-3">
          <AtelierMonogram size="sm" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-[#C8A27A]">
            Chamber 00 · Atelier Threshold
          </span>
        </div>

        <button
          type="button"
          onClick={onEnter}
          className="border border-[#272E3E] bg-[#0F131D]/90 px-4 py-1.5 font-mono text-xs text-[#D4CEC4] transition-colors hover:border-[#C8A27A] hover:text-[#F4EFE6]"
        >
          {portal.skipLabel}
        </button>
      </div>

      {/* Centered Sculptural Typographic Monolith */}
      <div
        className={`relative z-10 mx-auto max-w-2xl px-6 text-center transition-all duration-700 ${
          opening ? 'scale-125 opacity-0' : 'scale-100 opacity-100'
        }`}
        style={{
          transform: opening
            ? 'scale(1.25)'
            : `translate3d(${-offset.x * 0.25}px, ${-offset.y * 0.25}px, 0)`,
        }}
      >
        <p className="font-mono text-[11px] uppercase tracking-[0.24em] text-[#C8A27A]">
          {portal.eyebrow}
        </p>

        <p className="mt-6 font-serif text-2xl italic tracking-wide text-[#D4CEC4] sm:text-3xl">
          &ldquo;{portal.quote}&rdquo;
        </p>

        <h1 className="mt-5 font-serif text-4xl font-semibold tracking-[0.16em] text-[#F4EFE6] sm:text-6xl">
          {portal.name}
        </h1>

        <p className="mt-4 font-mono text-xs uppercase tracking-[0.2em] text-[#6E8FA6] sm:text-sm">
          {portal.subtitle}
        </p>

        <div className="mt-10 flex flex-col items-center gap-4">
          <button
            type="button"
            onClick={triggerDoorway}
            className="group relative inline-flex items-center gap-3 overflow-hidden border border-[#C8A27A]/80 bg-[#0F131D]/90 px-8 py-4 font-mono text-xs uppercase tracking-[0.22em] text-[#F4EFE6] shadow-bronze transition-all duration-300 hover:bg-[#C8A27A] hover:text-[#090C12]"
          >
            <span>{portal.enterLabel}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        <p className="mt-6 font-mono text-[10px] uppercase tracking-[0.2em] text-[#696E78]">
          Move cursor to trace ambient filaments
        </p>
      </div>
    </div>
  );
}
