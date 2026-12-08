import React from 'react';
import type { PortfolioEntry, PortfolioFolderId } from '../config/portfolioData';
import { ProceduralLatticePreview } from './ProceduralLatticePreview';

interface PortfolioFolderCardProps {
  folder: {
    id: PortfolioFolderId;
    label: string;
    subtitle: string;
  };
  items: PortfolioEntry[];
  isActive: boolean;
  isHovered: boolean;
  onMouseEnter: () => void;
  onMouseLeave: () => void;
  onClick: () => void;
}

export const PortfolioFolderCard: React.FC<PortfolioFolderCardProps> = ({
  folder,
  items,
  isActive,
  isHovered,
  onMouseEnter,
  onMouseLeave,
  onClick,
}) => {
  const previewSlice = items.slice(0, 3);

  return (
    <button
      type="button"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
      onClick={onClick}
      aria-label={`Buka folder ${folder.label} (${items.length} item)`}
      className="group relative mx-auto w-full max-w-[225px] pt-4 text-left focus:outline-none"
    >
      <div className="relative h-[152px] w-full">
        {/* Lapisan 1: Punggung Folder dengan Tab Kanan Atas */}
        <svg
          viewBox="0 0 360 240"
          fill="none"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full drop-shadow-[0_14px_24px_rgba(15,23,42,0.16)]"
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient
              id={`about-back-${folder.id}`}
              x1="180"
              y1="0"
              x2="180"
              y2="240"
              gradientUnits="userSpaceOnUse"
            >
              <stop offset="0%" stopColor="#334155" />
              <stop offset="45%" stopColor="#1e293b" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
          </defs>
          <path
            d="M 24 26 L 146 26 C 160 26 168 4 186 4 L 336 4 C 349.255 4 360 14.745 360 28 L 360 216 C 360 229.255 349.255 240 336 240 L 24 240 C 10.745 240 0 229.255 0 216 L 0 50 C 0 36.745 10.745 26 24 26 Z"
            fill={`url(#about-back-${folder.id})`}
            stroke={isActive ? 'rgba(56, 189, 248, 0.65)' : 'rgba(255, 255, 255, 0.16)'}
            strokeWidth="1.5"
          />
        </svg>

        {/* Lapisan 2: Tumpukan Gambar Karya di Dalam Kantong Folder */}
        <div className="pointer-events-none absolute inset-x-3 top-3.5 bottom-4 z-10 flex items-center justify-center">
          {previewSlice.map((preview, idx) => {
            const depthIndex = previewSlice.length - 1 - idx;
            const restShiftY = idx * 5 + 6;
            const hoverShiftY = -18 + idx * 7;
            const hoverRotate = idx === 0 ? -4.5 : idx === 1 ? 0.5 : 4.5;
            const hoverShiftX = idx === 0 ? -5 : idx === 2 ? 5 : 0;
            const scaleVal = 1 - idx * 0.045;

            const transformStyle = isHovered
              ? `translate3d(${hoverShiftX}px, ${hoverShiftY}px, 0) rotate(${hoverRotate}deg) scale(${scaleVal})`
              : `translate3d(0, ${restShiftY}px, 0) rotate(0deg) scale(${scaleVal})`;

            return (
              <div
                key={preview.id}
                style={{
                  zIndex: depthIndex + 1,
                  transform: transformStyle,
                  transition: 'transform 360ms cubic-bezier(0.16, 1, 0.3, 1)',
                }}
                className="absolute inset-x-0 top-0 h-[96px] overflow-hidden rounded-lg border border-white/45 bg-white shadow-[0_8px_18px_rgba(15,23,42,0.26)]"
              >
                {preview.proceduralVisual ? (
                  <ProceduralLatticePreview />
                ) : preview.imageUrl ? (
                  <img
                    src={preview.imageUrl}
                    alt=""
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover"
                  />
                ) : null}
              </div>
            );
          })}
        </div>

        {/* Lapisan 3: Kantong Kaca Depan (Tanpa backdrop-blur agar ramah WebGL) */}
        <div className="absolute inset-x-0 bottom-0 z-20 h-[110px]">
          <div
            aria-hidden="true"
            style={{ clipPath: `url(#about-clip-${folder.id})` }}
            className="pointer-events-none absolute inset-0 bg-slate-900/80"
          />

          <svg
            viewBox="0 0 360 176"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full"
            preserveAspectRatio="none"
          >
            <defs>
              <linearGradient
                id={`about-front-${folder.id}`}
                x1="180"
                y1="0"
                x2="180"
                y2="176"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="rgba(51, 65, 85, 0.48)" />
                <stop offset="100%" stopColor="rgba(15, 23, 42, 0.92)" />
              </linearGradient>
              <clipPath id={`about-clip-${folder.id}`} clipPathUnits="objectBoundingBox">
                <path d="M 0 0.136 C 0 0.061 0.03 0 0.067 0 L 0.378 0 C 0.428 0 0.45 0.136 0.506 0.136 L 0.933 0.136 C 0.97 0.136 1 0.197 1 0.273 L 1 0.864 C 1 0.939 0.97 1 0.933 1 L 0.067 1 C 0.03 1 0 0.939 0 0.864 Z" />
              </clipPath>
            </defs>

            <path
              d="M 0 24 C 0 10.745 10.745 0 24 0 L 136 0 C 154 0 162 24 182 24 L 336 24 C 349.255 24 360 34.745 360 48 L 360 152 C 360 165.255 349.255 176 336 176 L 24 176 C 10.745 176 0 165.255 0 152 Z"
              fill={`url(#about-front-${folder.id})`}
              stroke={isActive ? 'rgba(56, 189, 248, 0.8)' : 'rgba(255, 255, 255, 0.28)'}
              strokeWidth="1.5"
            />
          </svg>

          {/* Angka Jumlah + Nama Folder (Kiri) & Tombol ooo (Kanan) */}
          <div className="relative z-30 flex h-full items-end justify-between px-4 pb-3.5">
            <div>
              <p className="font-display text-2xl font-extrabold leading-none text-white tabular-nums">
                {items.length}
              </p>
              <h3 className="mt-0.5 font-display text-xs font-bold tracking-tight text-slate-100">
                {folder.label}
              </h3>
            </div>

            <div
              aria-hidden="true"
              className={`flex h-8 w-8 items-center justify-center rounded-lg border transition-colors duration-200 ${
                isActive
                  ? 'border-sky-400/70 bg-sky-500/25'
                  : 'border-white/20 bg-white/10 group-hover:border-sky-300/60 group-hover:bg-white/15'
              }`}
            >
              <span className="flex items-center gap-[1.5px]">
                <span className="h-[4.5px] w-[4.5px] rounded-full border-[1.25px] border-white" />
                <span className="h-[4.5px] w-[4.5px] rounded-full border-[1.25px] border-white" />
                <span className="h-[4.5px] w-[4.5px] rounded-full border-[1.25px] border-white" />
              </span>
            </div>
          </div>
        </div>
      </div>
    </button>
  );
};
