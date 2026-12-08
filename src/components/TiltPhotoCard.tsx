import React, { useEffect, useRef, useState } from 'react';
import { User } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { prefersReducedMotion } from '../utils/webgl';

interface TiltPhotoCardProps {
  maxTiltDeg?: number;
}

export const TiltPhotoCard: React.FC<TiltPhotoCardProps> = ({
  maxTiltDeg = PORTFOLIO_CONFIG.about.tilt.maxTiltDeg,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const sheenRef = useRef<HTMLDivElement | null>(null);
  const innerRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);

  const stateRef = useRef({
    targetRx: 0,
    targetRy: 0,
    currentRx: 0,
    currentRy: 0,
    targetSheenX: 50,
    targetSheenY: 30,
    currentSheenX: 50,
    currentSheenY: 30,
    hovering: false,
  });

  useEffect(() => {
    const isReduced = prefersReducedMotion();
    if (isReduced) return;

    let rafId = 0;
    const animate = () => {
      const s = stateRef.current;
      const ease = 0.11;
      s.currentRx += (s.targetRx - s.currentRx) * ease;
      s.currentRy += (s.targetRy - s.currentRy) * ease;
      s.currentSheenX += (s.targetSheenX - s.currentSheenX) * ease;
      s.currentSheenY += (s.targetSheenY - s.currentSheenY) * ease;

      if (cardRef.current) {
        const scale = s.hovering ? 1.02 : 1;
        cardRef.current.style.transform = `perspective(1100px) rotateX(${s.currentRx.toFixed(
          3
        )}deg) rotateY(${s.currentRy.toFixed(3)}deg) scale3d(${scale}, ${scale}, ${scale})`;
      }

      if (innerRef.current) {
        innerRef.current.style.transform = `translate3d(${(s.currentRy * -0.35).toFixed(2)}px, ${(
          s.currentRx * 0.35
        ).toFixed(2)}px, 20px)`;
      }

      if (sheenRef.current) {
        sheenRef.current.style.opacity = s.hovering ? '1' : '0.22';
        sheenRef.current.style.background = `radial-gradient(circle at ${s.currentSheenX.toFixed(
          1
        )}% ${s.currentSheenY.toFixed(
          1
        )}%, rgba(255, 255, 255, 0.32) 0%, rgba(14, 165, 233, 0.12) 28%, rgba(255, 255, 255, 0) 68%)`;
      }

      rafId = requestAnimationFrame(animate);
    };

    rafId = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;

    const s = stateRef.current;
    s.hovering = true;
    s.targetRy = (px - 0.5) * 2 * maxTiltDeg;
    s.targetRx = -(py - 0.5) * 2 * maxTiltDeg;
    s.targetSheenX = px * 100;
    s.targetSheenY = py * 100;
  };

  const handlePointerLeave = () => {
    const s = stateRef.current;
    s.hovering = false;
    s.targetRx = 0;
    s.targetRy = 0;
    s.targetSheenX = 50;
    s.targetSheenY = 30;
  };

  return (
    <div className="flex items-center justify-center">
      <div
        ref={cardRef}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
        className="relative w-full max-w-[300px] cursor-pointer overflow-hidden rounded-2xl border border-slate-200 bg-white p-2.5 shadow-[0_24px_56px_-16px_rgba(15,23,42,0.16)]"
      >
        <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-100">
          {!imgError ? (
            <img
              src={PORTFOLIO_CONFIG.about.portraitUrl}
              alt={`Foto profil ${PORTFOLIO_CONFIG.name}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover object-center select-none"
              draggable={false}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-gradient-to-br from-slate-100 via-sky-50 to-lime-50 p-4 text-center">
              <User className="h-9 w-9 text-sky-600" />
              <p className="font-display text-sm font-semibold text-slate-900">
                {PORTFOLIO_CONFIG.name}
              </p>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/15 to-transparent"
          />

          <div
            ref={sheenRef}
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 transition-opacity duration-200"
          />

          <div
            ref={innerRef}
            style={{ transform: 'translateZ(20px)' }}
            className="pointer-events-none absolute bottom-0 left-0 right-0 p-4"
          >
            <h3 className="font-display text-sm font-bold text-white">
              {PORTFOLIO_CONFIG.name}
            </h3>
            <p className="mt-0.5 text-[11px] font-medium text-sky-200">
              {PORTFOLIO_CONFIG.role}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};
