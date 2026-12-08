import React, { useState } from 'react';
import { ArrowRight, Layers } from 'lucide-react';
import type { PortfolioEntry } from '../config/portfolioData';
import { ProceduralLatticePreview } from './ProceduralLatticePreview';

interface ProjectCardProps {
  item: PortfolioEntry;
  onOpenExplanation: (item: PortfolioEntry) => void;
}

/**
 * Kartu portofolio ringkas bertema gelap selaras latar #090d16 sesudah transisi zoom.
 * Tanpa angka 01, tanpa animasi sentuh, dan tombol Open langsung ke link atau penjelasan.
 */
export const ProjectCard: React.FC<ProjectCardProps> = ({ item, onOpenExplanation }) => {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="flex w-[248px] shrink-0 snap-start flex-col overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-3.5 shadow-[0_14px_34px_-14px_rgba(2,6,23,0.72)] sm:w-[260px]">
      {/* Pratinjau Media */}
      <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-slate-800 bg-slate-950">
        {item.proceduralVisual ? (
          <ProceduralLatticePreview />
        ) : item.imageUrl && !imgError ? (
          <img
            src={item.imageUrl}
            alt={`Pratinjau ${item.title}`}
            referrerPolicy="no-referrer"
            onError={() => setImgError(true)}
            draggable={false}
            className="h-full w-full object-cover select-none"
          />
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-1.5 bg-slate-950 p-4 text-center">
            <Layers className="h-5 w-5 text-sky-400" />
            <span className="font-display text-xs font-semibold text-slate-100">
              {item.title}
            </span>
          </div>
        )}
      </div>

      {/* Konten Kartu Ringkas */}
      <div className="mt-3.5 flex flex-1 flex-col justify-between">
        <div>
          <h3 className="truncate font-display text-sm font-bold tracking-tight text-white">
            {item.title}
          </h3>

          <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-slate-300">
            {item.summary}
          </p>
        </div>

        <div className="mt-4">
          {item.published && item.url ? (
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400"
            >
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </a>
          ) : (
            <button
              type="button"
              onClick={() => onOpenExplanation(item)}
              className="inline-flex min-h-[34px] items-center gap-1.5 rounded-lg bg-sky-500 px-3.5 py-1.5 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-sky-400"
            >
              <span>Open</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>
    </article>
  );
};
