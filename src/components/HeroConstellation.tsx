import React, { useEffect, useRef } from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { prefersReducedMotion } from '../utils/webgl';

export const HeroConstellation: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const contentRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    let rafId = 0;
    let currentP = 0;

    const tick = () => {
      const section = sectionRef.current;
      const content = contentRef.current;
      if (section && content) {
        const rect = section.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const rawP = Math.max(0, Math.min(1, -rect.top / Math.max(vh * 0.85, 1)));
        currentP += (rawP - currentP) * 0.18;
        const p = Math.abs(rawP - currentP) < 0.0005 ? rawP : currentP;

        const translateY = -p * 64;
        const scale = 1 - p * 0.055;
        const opacity = Math.max(0, 1 - p * 1.28);

        content.style.transform = `translate3d(0, ${translateY.toFixed(1)}px, 0) scale(${scale.toFixed(
          4
        )})`;
        content.style.opacity = opacity.toFixed(3);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, []);

  return (
    <section
      ref={sectionRef}
      id="home"
      className="relative flex min-h-screen w-full items-center overflow-hidden bg-transparent pt-16"
    >
      {/* Tipografi Hero Tunggal Terpusat dengan transisi parallax keluar */}
      <div
        ref={contentRef}
        style={{ willChange: 'transform, opacity' }}
        className="pointer-events-none relative z-10 mx-auto flex w-full max-w-[1440px] justify-center px-6 py-20 text-center md:px-10"
      >
        <h1 className="max-w-5xl font-display text-5xl font-extrabold tracking-tight text-slate-950 sm:text-7xl lg:text-[5.5rem] lg:leading-[1.04]">
          <span className="block">WELCOME TO MY</span>
          <span className="mt-1.5 block bg-gradient-to-r from-sky-500 via-sky-600 to-lime-600 bg-clip-text text-transparent">
            PORTFOLIO
          </span>
        </h1>
      </div>
    </section>
  );
};
