import React, { useRef, useState } from 'react';
import type { TimelineEntryItem } from '../config/portfolioData';
import { TimelineLogo } from './TimelineLogos';

interface TimelineColumnProps {
  title: string;
  items: TimelineEntryItem[];
}

/**
 * Kolom timeline vertikal ringkas menggunakan logo sekolah/tempat kerja/tool.
 * Menampilkan tepat 3 item, tanpa tombol slider, dan dapat di-slide ke bawah/atas
 * lewat drag mouse, usap sentuh, maupun gulir trackpad/mouse wheel.
 */
export const TimelineColumn: React.FC<TimelineColumnProps> = ({ title, items }) => {
  const [focusedId, setFocusedId] = useState<string>(() => items[0]?.id ?? '');
  const listRef = useRef<HTMLDivElement | null>(null);
  const dragState = useRef({
    isDown: false,
    startY: 0,
    scrollTop: 0,
    moved: false,
  });

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = listRef.current;
    if (!el) return;
    dragState.current.isDown = true;
    dragState.current.moved = false;
    dragState.current.startY = e.pageY;
    dragState.current.scrollTop = el.scrollTop;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = listRef.current;
    if (!el || !dragState.current.isDown) return;
    const deltaY = e.pageY - dragState.current.startY;
    if (Math.abs(deltaY) > 4) {
      dragState.current.moved = true;
    }
    el.scrollTop = dragState.current.scrollTop - deltaY * 1.15;
  };

  const handleMouseUpOrLeave = () => {
    dragState.current.isDown = false;
  };

  return (
    <div className="mx-auto flex w-full max-w-xs flex-col">
      <div className="mb-2.5 flex items-center justify-between">
        <h3 className="font-display text-sm font-bold tracking-tight text-slate-950">
          {title}
        </h3>
      </div>

      {/* Viewport tepat 3 item (160px), item ke-4 dst tersembunyi hingga di-slide ke bawah */}
      <div
        ref={listRef}
        data-lenis-prevent
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        style={{ scrollbarWidth: 'none' }}
        className="h-[160px] cursor-grab touch-pan-y overflow-y-auto overscroll-contain pr-1 select-none active:cursor-grabbing [&::-webkit-scrollbar]:hidden"
      >
        <div className="relative space-y-2">
          {items.map((item, idx) => {
            const isActive = item.id === focusedId;
            const isLastItem = idx === items.length - 1;

            return (
              <div
                key={item.id}
                role="button"
                tabIndex={0}
                onClick={() => {
                  if (!dragState.current.moved) {
                    setFocusedId(item.id);
                  }
                }}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setFocusedId(item.id);
                  }
                }}
                className="group relative flex h-[48px] items-center gap-2.5 rounded-xl px-1 text-left transition-colors focus:outline-none"
              >
                {/* Garis vertikal penghubung antar-logo */}
                {!isLastItem && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-[38px] left-[18px] h-[28px] w-px bg-slate-200/90"
                  />
                )}

                {/* Node Logo Sekolah / Tempat Kerja / Tool */}
                <span
                  className={`relative z-10 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-white transition-all duration-200 ${
                    isActive
                      ? 'shadow-[0_4px_14px_rgba(14,165,233,0.28)] ring-2 ring-sky-500/80'
                      : 'ring-1 ring-slate-200/90 group-hover:ring-sky-300'
                  }`}
                >
                  <TimelineLogo
                    logoKey={item.logoKey}
                    logoUrl={item.logoUrl}
                    alt={`Logo ${item.organization}`}
                  />
                </span>

                {/* Isi Item Ringkas */}
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`truncate text-xs font-bold leading-tight transition-colors ${
                        isActive
                          ? 'text-slate-950'
                          : 'text-slate-700 group-hover:text-slate-950'
                      }`}
                    >
                      {item.organization}
                    </span>

                    {item.period && (
                      <span className="shrink-0 text-[10px] font-medium text-slate-400 tabular-nums whitespace-nowrap">
                        {item.period}
                      </span>
                    )}
                  </div>

                  <p
                    className={`mt-0.5 truncate text-[11px] leading-snug transition-colors ${
                      isActive
                        ? 'font-medium text-slate-600'
                        : 'text-slate-500 group-hover:text-slate-700'
                    }`}
                  >
                    {item.title}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
