import React from 'react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';

export const Footer: React.FC = () => {
  return (
    <footer className="relative z-10 bg-transparent py-10">
      <div className="mx-auto flex max-w-[1440px] items-center justify-center px-6 text-center md:px-10">
        <div className="text-xs text-slate-400">
          <span className="font-semibold text-slate-100">{PORTFOLIO_CONFIG.name}</span>
          <span aria-hidden="true" className="mx-2">
            ·
          </span>
          <span>© 2026 Hak cipta dilindungi</span>
        </div>
      </div>
    </footer>
  );
};
