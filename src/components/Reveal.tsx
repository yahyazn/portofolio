import React, { useEffect, useRef, useState } from 'react';
import { prefersReducedMotion } from '../utils/webgl';

interface RevealProps {
  children: React.ReactNode;
  delayMs?: number;
  yOffset?: number;
  scaleFrom?: number;
  className?: string;
}

/**
 * Pembungkus animasi masuk berbasis IntersectionObserver (compositor-only: transform & opacity)
 * untuk membuat transisi antar-bagian terasa hidup tanpa membebani CPU/GPU.
 */
export const Reveal: React.FC<RevealProps> = ({
  children,
  delayMs = 0,
  yOffset = 26,
  scaleFrom = 0.97,
  className = '',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(() => prefersReducedMotion());

  useEffect(() => {
    if (visible) return;
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -36px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <div
      ref={ref}
      style={{
        opacity: visible ? 1 : 0,
        transform: visible
          ? 'translate3d(0, 0, 0) scale(1)'
          : `translate3d(0, ${yOffset}px, 0) scale(${scaleFrom})`,
        transition: `opacity 680ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms, transform 760ms cubic-bezier(0.22, 1, 0.36, 1) ${delayMs}ms`,
        willChange: visible ? 'auto' : 'transform, opacity',
      }}
      className={className}
    >
      {children}
    </div>
  );
};
