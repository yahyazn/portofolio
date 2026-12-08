import React, { useEffect, useMemo, useRef, useState } from 'react';
import { Award, BadgeCheck, ChevronLeft, ChevronRight, Code2 } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type PortfolioEntry,
  type PortfolioFolderId,
} from '../config/portfolioData';
import { prefersReducedMotion } from '../utils/webgl';
import { ProjectCard } from './ProjectCard';
import { ProjectModal } from './ProjectModal';

interface PortfolioSectionProps {
  activeFolder: PortfolioFolderId;
  onSelectFolder: (folderId: PortfolioFolderId) => void;
  themeDarknessRef: React.MutableRefObject<number>;
  waveVisibilityRef: React.MutableRefObject<number>;
  onThemeDarkChange: (isDark: boolean) => void;
}

const TAB_ICONS: Record<PortfolioFolderId, React.ReactNode> = {
  project: <Code2 className="h-4 w-4" />,
  certificate: <BadgeCheck className="h-4 w-4" />,
  awards: <Award className="h-4 w-4" />,
};

const smoothstep = (edge0: number, edge1: number, x: number) => {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
};

export const PortfolioSection: React.FC<PortfolioSectionProps> = ({
  activeFolder,
  onSelectFolder,
  themeDarknessRef,
  waveVisibilityRef,
  onThemeDarkChange,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const zoomWordRef = useRef<HTMLDivElement | null>(null);
  const reticleRef = useRef<HTMLDivElement | null>(null);
  const innerReticleRef = useRef<HTMLDivElement | null>(null);
  const emergeHeaderRef = useRef<HTMLDivElement | null>(null);
  const sliderRef = useRef<HTMLDivElement | null>(null);
  const lastDarkStateRef = useRef(false);

  const dragState = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
    moved: false,
  });

  const [selectedItem, setSelectedItem] = useState<PortfolioEntry | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const visibleItems = useMemo(() => {
    return PORTFOLIO_CONFIG.portfolioItems.filter((entry) => entry.folder === activeFolder);
  }, [activeFolder]);

  // Reset posisi geser ke awal ketika kategori diganti
  useEffect(() => {
    if (sliderRef.current) {
      sliderRef.current.scrollTo({ left: 0, behavior: 'smooth' });
    }
  }, [activeFolder]);

  // Transisi masuk + zoom-through tipografi PORTOFOLIO + peralihan tema ke #090d16
  useEffect(() => {
    const isReduced = prefersReducedMotion();
    setReducedMotion(isReduced);

    if (isReduced) {
      const updateReducedDark = () => {
        const el = sectionRef.current;
        const homeEl = document.getElementById('home');
        if (!el) return;
        const rect = el.getBoundingClientRect();
        const vh = window.innerHeight || 800;
        const isDark = rect.top <= vh * 0.45;
        const inHero = homeEl ? homeEl.getBoundingClientRect().bottom > vh * 0.45 : false;
        themeDarknessRef.current = isDark ? 1 : 0;
        waveVisibilityRef.current = isDark || inHero ? 1 : 0;
        if (lastDarkStateRef.current !== isDark) {
          lastDarkStateRef.current = isDark;
          onThemeDarkChange(isDark);
        }
      };
      updateReducedDark();
      window.addEventListener('scroll', updateReducedDark, { passive: true });
      return () => {
        window.removeEventListener('scroll', updateReducedDark);
        themeDarknessRef.current = 0;
        waveVisibilityRef.current = 1;
      };
    }

    let rafId = 0;
    let currentProgress = 0;
    let currentApproach = 1;

    const updateZoomStage = () => {
      const stage = stageRef.current;
      const homeEl = document.getElementById('home');
      const vh = window.innerHeight || 800;

      // Gelombang terang hanya aktif saat di Beranda, meredup saat masuk ke About Me
      const lightWaveAlpha = homeEl
        ? smoothstep(vh * 0.35, vh * 0.85, homeEl.getBoundingClientRect().bottom)
        : 0;

      if (stage) {
        const rect = stage.getBoundingClientRect();

        // Fase pendekatan sebelum zoom (ketika panggung PORTOFOLIO mulai masuk dari bawah layar)
        const rawApproach = rect.top > 0 ? Math.max(0, Math.min(1, 1 - rect.top / vh)) : 1;
        currentApproach += (rawApproach - currentApproach) * 0.2;
        const ap = Math.abs(rawApproach - currentApproach) < 0.0005 ? rawApproach : currentApproach;

        const scrollable = Math.max(rect.height - vh, 1);
        const rawProgress = Math.max(0, Math.min(1, -rect.top / scrollable));

        currentProgress += (rawProgress - currentProgress) * 0.22;
        const p = Math.abs(rawProgress - currentProgress) < 0.0005 ? rawProgress : currentProgress;

        const zoomT = Math.max(0, Math.min(1, (p - 0.04) / 0.68));
        const approachScale = 0.84 + ap * 0.16;
        const wordScale = approachScale + Math.pow(zoomT, 2.25) * 14.5;
        const approachOpacity = 0.2 + ap * 0.8;
        const zoomFade = zoomT < 0.45 ? 1 : Math.max(0, 1 - (zoomT - 0.45) / 0.42);
        const wordOpacity = approachOpacity * zoomFade;

        if (zoomWordRef.current) {
          zoomWordRef.current.style.transform = `translate3d(0, 0, 0) scale(${wordScale.toFixed(4)})`;
          zoomWordRef.current.style.opacity = wordOpacity.toFixed(3);
        }

        if (reticleRef.current) {
          const retScale = 0.82 + ap * 0.18 + zoomT * 2.4;
          const retOpacity = Math.max(0, ap * (1 - zoomT * 1.65));
          reticleRef.current.style.transform = `scale(${retScale.toFixed(3)}) rotate(${(
            zoomT * 38
          ).toFixed(2)}deg)`;
          reticleRef.current.style.opacity = retOpacity.toFixed(3);
        }

        if (innerReticleRef.current) {
          const innerScale = 0.72 + ap * 0.28 + zoomT * 3.1;
          const innerOpacity = Math.max(0, ap * 0.85 * (1 - zoomT * 1.8));
          innerReticleRef.current.style.transform = `scale(${innerScale.toFixed(3)}) rotate(${(
            -zoomT * 52
          ).toFixed(2)}deg)`;
          innerReticleRef.current.style.opacity = innerOpacity.toFixed(3);
        }

        const emergeT = Math.max(0, Math.min(1, (p - 0.38) / 0.48));
        const headerScale = 0.94 + emergeT * 0.06;
        const headerOpacity = emergeT;
        const headerY = (1 - emergeT) * 24;

        if (emergeHeaderRef.current) {
          emergeHeaderRef.current.style.transform = `translate3d(0, ${headerY.toFixed(
            1
          )}px, 0) scale(${headerScale.toFixed(4)})`;
          emergeHeaderRef.current.style.opacity = headerOpacity.toFixed(3);
          emergeHeaderRef.current.style.pointerEvents = emergeT > 0.25 ? 'auto' : 'none';
        }

        // Tema gelap & gelombang mode gelap baru aktif setelah transisi zoom Portofolio masuk
        const darkness = smoothstep(0.16, 0.58, p);
        const darkWaveAlpha = smoothstep(0.32, 0.72, p);
        themeDarknessRef.current = darkness;
        waveVisibilityRef.current = Math.max(lightWaveAlpha, darkWaveAlpha);

        const isDarkNow = darkness >= 0.48;
        if (isDarkNow !== lastDarkStateRef.current) {
          lastDarkStateRef.current = isDarkNow;
          onThemeDarkChange(isDarkNow);
        }
      }

      rafId = requestAnimationFrame(updateZoomStage);
    };

    rafId = requestAnimationFrame(updateZoomStage);
    return () => {
      cancelAnimationFrame(rafId);
      themeDarknessRef.current = 0;
      waveVisibilityRef.current = 1;
    };
  }, [onThemeDarkChange, themeDarknessRef, waveVisibilityRef]);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider) return;
    dragState.current.isDown = true;
    dragState.current.moved = false;
    dragState.current.startX = e.pageX - slider.offsetLeft;
    dragState.current.scrollLeft = slider.scrollLeft;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const slider = sliderRef.current;
    if (!slider || !dragState.current.isDown) return;
    const x = e.pageX - slider.offsetLeft;
    const walk = (x - dragState.current.startX) * 1.3;
    if (Math.abs(walk) > 4) {
      dragState.current.moved = true;
    }
    slider.scrollLeft = dragState.current.scrollLeft - walk;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  const scrollSliderBy = (delta: number) => {
    sliderRef.current?.scrollBy({ left: delta, behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      id="portfolio"
      className="relative overflow-hidden bg-transparent"
    >
      {!reducedMotion ? (
        <div ref={stageRef} className="relative h-[155vh] w-full">
          <div className="sticky top-0 flex h-screen w-full items-center justify-center overflow-hidden px-6">
            <div
              ref={reticleRef}
              aria-hidden="true"
              style={{ willChange: 'transform, opacity' }}
              className="pointer-events-none absolute h-[58vmin] w-[58vmin] rounded-full border border-sky-400/35"
            />
            <div
              ref={innerReticleRef}
              aria-hidden="true"
              style={{ willChange: 'transform, opacity' }}
              className="pointer-events-none absolute h-[40vmin] w-[40vmin] rounded-full border border-dashed border-sky-300/35"
            />

            {/* Lapisan A: Tulisan PORTOFOLIO berwarna gelap (#090d16) yang menjadi tema sesudah zoom */}
            <div
              ref={zoomWordRef}
              style={{ willChange: 'transform, opacity' }}
              className="pointer-events-none relative z-20 flex flex-col items-center text-center"
            >
              <h2 className="font-display text-[clamp(3.3rem,13.5vw,12rem)] font-extrabold leading-none tracking-tighter text-[#090d16] select-none">
                PORTOFOLIO
              </h2>
            </div>
          </div>
        </div>
      ) : null}

      {/* Kontainer Utama Portofolio (Tema gelap #090d16 selaras warna huruf PORTOFOLIO) */}
      <div
        id="portfolio-grid"
        ref={emergeHeaderRef}
        style={reducedMotion ? undefined : { opacity: 0, willChange: 'transform, opacity' }}
        className={`relative z-30 mx-auto max-w-[1440px] px-6 pb-24 md:px-10 ${
          reducedMotion ? 'pt-24' : '-mt-[88vh] pt-24'
        }`}
      >
        {/* Judul Terpusat & Segmented Tab Projects / Certificates / Awards */}
        <div className="flex flex-col items-center text-center">
          <h2 className="mb-5 font-display text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Portofolio
          </h2>

          <div
            role="tablist"
            aria-label="Kategori portofolio"
            className="inline-flex items-center gap-1 rounded-2xl border border-slate-800 bg-slate-900/95 p-1.5 shadow-[0_18px_38px_-14px_rgba(2,6,23,0.75)]"
          >
            {PORTFOLIO_CONFIG.folders.map((folder) => {
              const isSelected = activeFolder === folder.id;
              return (
                <button
                  key={folder.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectFolder(folder.id)}
                  className={`flex min-w-[96px] flex-col items-center justify-center gap-1 rounded-xl px-5 py-2.5 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors sm:min-w-[118px] ${
                    isSelected
                      ? 'bg-sky-500 text-white shadow-sm'
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                  }`}
                >
                  {TAB_ICONS[folder.id]}
                  <span>{folder.label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Baris Kartu Horizontal yang Bisa Digeser (Drag / Scroll / Panah) */}
        <div className="relative mt-14">
          <div className="mb-4 flex items-center justify-end gap-2">
            <button
              type="button"
              onClick={() => scrollSliderBy(-290)}
              aria-label="Geser ke kiri"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/95 text-slate-200 shadow-sm transition-colors hover:border-sky-400 hover:text-sky-300"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSliderBy(290)}
              aria-label="Geser ke kanan"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-700/80 bg-slate-900/95 text-slate-200 shadow-sm transition-colors hover:border-sky-400 hover:text-sky-300"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>

          <div
            key={activeFolder}
            ref={sliderRef}
            onMouseDown={handleMouseDown}
            onMouseMove={handleMouseMove}
            onMouseUp={handleMouseUpOrLeave}
            onMouseLeave={handleMouseUpOrLeave}
            style={{ scrollbarWidth: 'none' }}
            className="animate-project-enter flex cursor-grab snap-x snap-proximity gap-5 overflow-x-auto pb-4 active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
          >
            {visibleItems.map((item) => (
              <ProjectCard
                key={item.id}
                item={item}
                onOpenExplanation={(entry) => {
                  if (!dragState.current.moved) {
                    setSelectedItem(entry);
                  }
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal Penjelasan (hanya untuk item yang belum dipublikasikan) */}
      <ProjectModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
};
