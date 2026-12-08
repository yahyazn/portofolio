import React, { useEffect, useRef } from 'react';
import { prefersReducedMotion } from '../utils/webgl';

/**
 * Kanvas prosedural gelombang harmonik bernuansa biru langit dan hijau daun
 * di atas latar belakang terang.
 */
export const ProceduralLatticePreview: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const isReduced = prefersReducedMotion();
    let rafId = 0;
    let time = 0;

    const draw = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.clientWidth || 400;
      const h = canvas.clientHeight || 300;
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(0, 0, w, h);

      const cols = 16;
      const rows = 11;
      const padX = w * 0.1;
      const padY = h * 0.14;
      const stepX = (w - padX * 2) / (cols - 1);
      const stepY = (h - padY * 2) / (rows - 1);

      if (!isReduced) {
        time += 0.018;
      }

      for (let r = 0; r < rows; r++) {
        ctx.beginPath();
        for (let c = 0; c < cols; c++) {
          const baseX = padX + c * stepX;
          const baseY = padY + r * stepY;
          const wave =
            Math.sin(c * 0.45 + time + r * 0.35) * 5.5 +
            Math.cos(r * 0.6 - time * 0.8) * 3.2;
          const x = baseX;
          const y = baseY + wave;
          if (c === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const alpha = 0.25 + (r / rows) * 0.4;
        ctx.strokeStyle =
          r % 2 === 0
            ? `rgba(14, 165, 233, ${alpha})`
            : `rgba(101, 163, 13, ${alpha * 0.85})`;
        ctx.lineWidth = r === Math.floor(rows / 2) ? 1.8 : 1.1;
        ctx.stroke();
      }

      for (let r = 0; r < rows; r += 2) {
        for (let c = 0; c < cols; c += 2) {
          const baseX = padX + c * stepX;
          const baseY = padY + r * stepY;
          const wave =
            Math.sin(c * 0.45 + time + r * 0.35) * 5.5 +
            Math.cos(r * 0.6 - time * 0.8) * 3.2;
          ctx.fillStyle =
            (r + c) % 4 === 0 ? 'rgba(14, 165, 233, 0.9)' : 'rgba(101, 163, 13, 0.75)';
          ctx.beginPath();
          ctx.arc(baseX, baseY + wave, (r + c) % 4 === 0 ? 2.4 : 1.6, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.restore();

      if (!isReduced) {
        rafId = requestAnimationFrame(draw);
      }
    };

    draw();
    return () => cancelAnimationFrame(rafId);
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full block" aria-hidden="true" />;
};
