import React, { useMemo, useState } from 'react';
import { FileText } from 'lucide-react';
import {
  PORTFOLIO_CONFIG,
  type PortfolioEntry,
  type PortfolioFolderId,
} from '../config/portfolioData';
import { PortfolioFolderCard } from './PortfolioFolderCard';
import { Reveal } from './Reveal';
import { TiltPhotoCard } from './TiltPhotoCard';
import { TimelineColumn } from './TimelineColumn';

interface AboutSectionProps {
  activeFolder: PortfolioFolderId;
  onOpenFolder: (folderId: PortfolioFolderId) => void;
}

export const AboutSection: React.FC<AboutSectionProps> = ({
  activeFolder,
  onOpenFolder,
}) => {
  const [hoveredFolder, setHoveredFolder] = useState<PortfolioFolderId | null>(null);

  const folderItemsMap = useMemo(() => {
    const grouped: Record<PortfolioFolderId, PortfolioEntry[]> = {
      project: [],
      certificate: [],
      awards: [],
    };
    PORTFOLIO_CONFIG.portfolioItems.forEach((entry) => {
      grouped[entry.folder].push(entry);
    });
    return grouped;
  }, []);

  return (
    <section
      id="about"
      className="relative overflow-hidden bg-transparent py-14 md:py-16"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        {/* Judul Terpusat */}
        <Reveal yOffset={20} delayMs={0}>
          <div className="text-center">
            <h2 className="font-display text-3xl font-extrabold tracking-tight text-slate-950 sm:text-4xl">
              About Me
            </h2>
          </div>
        </Reveal>

        {/* Baris Atas 3 Kolom: [Hi, I'm + Nama + View CV] [Foto Tengah] [Deskripsi Singkat] */}
        <div className="mt-7 grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Kolom Kiri: Sapaan, Nama & Tombol View CV */}
          <Reveal yOffset={24} delayMs={70} className="lg:col-span-4">
            <div className="flex flex-col items-start">
              <p className="font-display text-2xl font-bold text-sky-600 sm:text-3xl">
                Hi, I&apos;m
              </p>
              <h3 className="mt-1 font-display text-4xl font-extrabold leading-tight tracking-tight text-slate-950 sm:text-[2.75rem]">
                {PORTFOLIO_CONFIG.name}
              </h3>

              <a
                href={PORTFOLIO_CONFIG.about.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-sky-600 px-5 py-2.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-sm transition-colors hover:bg-sky-500"
              >
                <FileText className="h-4 w-4" />
                <span>View CV</span>
              </a>
            </div>
          </Reveal>

          {/* Kolom Tengah: Foto Profil Ukuran Penuh */}
          <Reveal yOffset={28} scaleFrom={0.94} delayMs={130} className="flex justify-center lg:col-span-4">
            <TiltPhotoCard />
          </Reveal>

          {/* Kolom Kanan: Deskripsi Singkat */}
          <Reveal yOffset={24} delayMs={190} className="lg:col-span-4">
            <div className="flex flex-col items-start">
              <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                {PORTFOLIO_CONFIG.about.shortBio}
              </p>
            </div>
          </Reveal>
        </div>

        {/* Baris Tengah 3 Kolom Sejajar: Pendidikan, Pengalaman, Tools */}
        <div className="mt-9 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-6">
          <Reveal yOffset={22} delayMs={120}>
            <TimelineColumn
              title="Pendidikan"
              items={PORTFOLIO_CONFIG.about.education}
            />
          </Reveal>
          <Reveal yOffset={22} delayMs={190}>
            <TimelineColumn
              title="Pengalaman"
              items={PORTFOLIO_CONFIG.about.experiences}
            />
          </Reveal>
          <Reveal yOffset={22} delayMs={260}>
            <TimelineColumn
              title="Tools"
              items={PORTFOLIO_CONFIG.about.tools}
            />
          </Reveal>
        </div>

        {/* Baris Bawah: 3 Folder Portofolio Berukuran Ringkas */}
        <div className="mx-auto mt-9 max-w-3xl">
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 sm:gap-7">
            {PORTFOLIO_CONFIG.folders.map((folder, idx) => (
              <Reveal key={folder.id} yOffset={26} scaleFrom={0.94} delayMs={140 + idx * 80}>
                <PortfolioFolderCard
                  folder={folder}
                  items={folderItemsMap[folder.id]}
                  isActive={activeFolder === folder.id}
                  isHovered={hoveredFolder === folder.id}
                  onMouseEnter={() => setHoveredFolder(folder.id)}
                  onMouseLeave={() => setHoveredFolder(null)}
                  onClick={() => onOpenFolder(folder.id)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
