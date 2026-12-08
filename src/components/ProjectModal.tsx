import React, { useEffect, useState } from 'react';
import { Layers, X } from 'lucide-react';
import type { PortfolioEntry } from '../config/portfolioData';
import { ProceduralLatticePreview } from './ProceduralLatticePreview';

interface ProjectModalProps {
  item: PortfolioEntry | null;
  onClose: () => void;
}

/**
 * Modal penjelasan khusus untuk karya yang belum dipublikasikan secara daring.
 */
export const ProjectModal: React.FC<ProjectModalProps> = ({ item, onClose }) => {
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    setImgError(false);
  }, [item?.id]);

  useEffect(() => {
    if (!item) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/75 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative max-h-[88vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-slate-700/80 bg-slate-900 shadow-2xl"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup penjelasan"
          className="absolute top-4 right-4 z-30 flex h-10 w-10 items-center justify-center rounded-full border border-slate-700 bg-slate-800/95 text-slate-200 shadow-sm transition-colors hover:border-sky-400 hover:text-sky-300"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Visual Utama */}
        <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-slate-800 bg-slate-950">
          {item.proceduralVisual ? (
            <ProceduralLatticePreview />
          ) : item.imageUrl && !imgError ? (
            <img
              src={item.imageUrl}
              alt={`Pratinjau ${item.title}`}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-950">
              <Layers className="h-8 w-8 text-sky-400" />
              <p className="font-display text-base font-semibold text-white">{item.title}</p>
            </div>
          )}
        </div>

        {/* Penjelasan Karya (Tanpa tautan publik karena belum dipublikasikan) */}
        <div className="p-6 sm:p-8">
          <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
            <span className="font-medium text-sky-400">{item.category}</span>
            <span aria-hidden="true">·</span>
            <span>{item.issuerOrClient}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{item.year}</span>
          </div>

          <h2
            id="project-modal-title"
            className="mt-2.5 font-display text-2xl font-bold tracking-tight text-white"
          >
            {item.title}
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-slate-300">{item.summary}</p>

          <div className="mt-6 border-t border-slate-800 pt-5">
            <h3 className="text-xs font-semibold tracking-wider text-slate-200 uppercase">
              Penjelasan
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-300">{item.explanation}</p>
          </div>

          <div className="mt-6 border-t border-slate-800 pt-4 text-xs text-slate-400">
            <span>{item.tags.join(' · ')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
