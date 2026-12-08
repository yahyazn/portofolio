import React, { useState, useEffect, useRef } from 'react';
import { Menu, X } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

interface HeaderProps {
  onNavigate: (sectionId: string) => void;
  isDarkTheme?: boolean;
}

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'portfolio', label: 'Portfolio' },
  { id: 'contact', label: 'Contact' },
];

export const Header: React.FC<HeaderProps> = ({ onNavigate, isDarkTheme = false }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const progressBarRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);

      const maxScroll = Math.max(
        document.documentElement.scrollHeight - window.innerHeight,
        1
      );
      const progress = Math.max(0, Math.min(1, y / maxScroll));
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }

      const vh = window.innerHeight || 800;
      const triggerY = vh * 0.42;
      let current = 'home';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerY) {
          current = item.id;
        }
      }
      setActiveSection(current);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        isDarkTheme
          ? 'border-b border-slate-800/80 bg-[#090d16]/95'
          : scrolled
            ? 'border-b border-slate-200/80 bg-white/95'
            : 'border-b border-slate-200/40 bg-white/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-8 px-6 md:px-10">
        {/* Nama brand bersih tanpa teks pendukung */}
        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, 'home')}
          className={`font-display text-lg font-bold tracking-tight whitespace-nowrap shrink-0 transition-colors ${
            isDarkTheme
              ? 'text-white hover:text-sky-400'
              : 'text-slate-900 hover:text-sky-600'
          }`}
        >
          {PORTFOLIO_CONFIG.shortMark}
        </a>

        {/* Tautan navigasi utama dengan indikator seksi aktif */}
        <nav
          aria-label="Navigasi utama"
          className="hidden md:flex items-center gap-8 text-sm font-medium"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleLinkClick(e, item.id)}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors after:absolute after:left-0 after:bottom-0 after:h-0.5 after:bg-sky-500 after:transition-all after:duration-200 ${
                  isActive ? 'after:w-full' : 'after:w-0 hover:after:w-full'
                } ${
                  isDarkTheme
                    ? isActive
                      ? 'text-sky-400'
                      : 'text-slate-300 hover:text-white'
                    : isActive
                      ? 'text-sky-600'
                      : 'text-slate-600 hover:text-slate-950'
                }`}
              >
                {item.label}
              </a>
            );
          })}
        </nav>

        {/* Tombol menu seluler */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
          className={`inline-flex md:hidden h-11 w-11 items-center justify-center rounded-lg border transition-colors ${
            isDarkTheme
              ? 'border-slate-700 bg-slate-900 text-slate-100 hover:border-sky-400'
              : 'border-slate-200 bg-white text-slate-800 hover:border-sky-500'
          }`}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Garis progres gulir tipis di tepi bawah header */}
      <div
        ref={progressBarRef}
        aria-hidden="true"
        style={{ transform: 'scaleX(0)', transformOrigin: 'left', willChange: 'transform' }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-gradient-to-r from-sky-500 via-sky-400 to-lime-500"
      />

      {/* Menu Seluler */}
      {mobileOpen && (
        <div
          className={`md:hidden border-b px-6 py-4 ${
            isDarkTheme ? 'border-slate-800 bg-[#090d16]' : 'border-slate-200 bg-white'
          }`}
        >
          <nav aria-label="Navigasi seluler" className="flex flex-col gap-2">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`flex min-h-[44px] items-center text-base font-medium transition-colors ${
                    isDarkTheme
                      ? isActive
                        ? 'text-sky-400'
                        : 'text-slate-200 hover:text-sky-400'
                      : isActive
                        ? 'text-sky-600'
                        : 'text-slate-700 hover:text-sky-600'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
};
