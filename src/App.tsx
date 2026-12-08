import React, { useEffect, useRef, useState } from 'react';
import Lenis from 'lenis';
import { Header } from './components/Header';
import { HeroConstellation } from './components/HeroConstellation';
import { AboutSection } from './components/AboutSection';
import { PortfolioSection } from './components/PortfolioSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { WaveFieldCanvas } from './components/WaveFieldCanvas';
import { MusicPlayer } from './components/MusicPlayer';
import { PORTFOLIO_CONFIG, type PortfolioFolderId } from './config/portfolioData';
import { prefersReducedMotion } from './utils/webgl';

export default function App() {
  const lenisRef = useRef<Lenis | null>(null);
  const themeDarknessRef = useRef(0);
  const waveVisibilityRef = useRef(1);
  const [activeFolder, setActiveFolder] = useState<PortfolioFolderId>('project');
  const [isDarkTheme, setIsDarkTheme] = useState(false);

  useEffect(() => {
    if (prefersReducedMotion()) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });
    lenisRef.current = lenis;

    if (
      PORTFOLIO_CONFIG.music.enabled &&
      sessionStorage.getItem('portfolio:intro') === null
    ) {
      lenis.stop();
    }

    const handleIntroDismissed = () => lenis.start();
    window.addEventListener('portfolio:intro-dismissed', handleIntroDismissed);

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    };
    rafId = requestAnimationFrame(raf);

    return () => {
      window.removeEventListener(
        'portfolio:intro-dismissed',
        handleIntroDismissed,
      );
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const handleNavigate = (sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;

    if (lenisRef.current) {
      lenisRef.current.scrollTo(target, { offset: 0 });
    } else {
      target.scrollIntoView({
        behavior: prefersReducedMotion() ? 'auto' : 'smooth',
        block: 'start',
      });
    }
  };

  const handleOpenFolderFromAbout = (folderId: PortfolioFolderId) => {
    setActiveFolder(folderId);
    handleNavigate('portfolio-grid');
  };

  return (
    <div className="relative min-h-screen bg-[#f8fafc] text-slate-900">
      {/* Latar Belakang Gelombang WebGL (Beranda & Mode Gelap Portofolio-Kontak) */}
      <WaveFieldCanvas
        themeDarknessRef={themeDarknessRef}
        waveVisibilityRef={waveVisibilityRef}
      />

      <Header onNavigate={handleNavigate} isDarkTheme={isDarkTheme} />

      <main className="relative z-10">
        <HeroConstellation />
        <AboutSection
          activeFolder={activeFolder}
          onOpenFolder={handleOpenFolderFromAbout}
        />
        <PortfolioSection
          activeFolder={activeFolder}
          onSelectFolder={setActiveFolder}
          themeDarknessRef={themeDarknessRef}
          waveVisibilityRef={waveVisibilityRef}
          onThemeDarkChange={setIsDarkTheme}
        />
        <ContactSection />
      </main>

      <Footer />
      <MusicPlayer />
    </div>
  );
}
