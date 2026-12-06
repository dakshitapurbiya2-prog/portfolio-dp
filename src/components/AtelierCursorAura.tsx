import { useEffect, useState } from 'react';

/**
 * Subtle museum-gallery pointer spotlight + precision coordinate reticle
 * active only on fine-pointer desktop devices and paused under reduced motion.
 */
export function AtelierCursorAura() {
  const [pos, setPos] = useState<{ x: number; y: number; visible: boolean }>({
    x: -300,
    y: -300,
    visible: false,
  });

  useEffect(() => {
    const finePointer = window.matchMedia('(pointer: fine)').matches;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!finePointer || reduced) return;

    const onMove = (e: PointerEvent) => {
      setPos({ x: e.clientX, y: e.clientY, visible: true });
    };

    const onLeave = () => {
      setPos((prev) => ({ ...prev, visible: false }));
    };

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseleave', onLeave);

    return () => {
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseleave', onLeave);
    };
  }, []);

  if (!pos.visible) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-20 hidden overflow-hidden lg:block"
    >
      {/* Atmospheric subtle warm bronze light diffusion */}
      <div
        className="absolute h-[520px] w-[520px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-opacity duration-300"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(200,162,122,0.085) 0%, rgba(110,143,166,0.03) 38%, transparent 70%)',
        }}
      />
    </div>
  );
}
