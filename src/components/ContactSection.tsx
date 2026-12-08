import React, { useState } from 'react';
import { ArrowUpRight, Mail, User } from 'lucide-react';
import { PORTFOLIO_CONFIG } from '../config/portfolioData';
import { Reveal } from './Reveal';

export const ContactSection: React.FC = () => {
  const [portraitError, setPortraitError] = useState(false);

  const contactChannels = [
    ...PORTFOLIO_CONFIG.contact.socials.map((social) => ({
      ...social,
      isMail: false,
      colSpanClass: '',
    })),
    {
      label: 'Email',
      href: `mailto:${PORTFOLIO_CONFIG.contact.email}`,
      handle: PORTFOLIO_CONFIG.contact.email,
      isMail: true,
      colSpanClass: 'sm:col-span-2',
    },
  ];

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-transparent py-24 md:py-32"
    >
      <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-12 md:gap-10 lg:gap-14">
          {/* Kolom Kiri: Foto Profil dengan Transisi Masuk & Animasi Mengambang */}
          <Reveal
            yOffset={30}
            scaleFrom={0.95}
            delayMs={40}
            className="flex justify-center md:col-span-5 md:justify-start lg:col-span-4"
          >
            <div className="w-full max-w-[340px] animate-float-gentle">
              <div className="overflow-hidden rounded-2xl border border-slate-800 bg-slate-900 p-2.5 shadow-[0_24px_55px_-18px_rgba(14,165,233,0.28)]">
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-xl bg-slate-950">
                  {!portraitError ? (
                    <img
                      src={PORTFOLIO_CONFIG.about.portraitUrl}
                      alt={`Foto ${PORTFOLIO_CONFIG.name}`}
                      referrerPolicy="no-referrer"
                      onError={() => setPortraitError(true)}
                      className="h-full w-full object-cover object-center"
                    />
                  ) : (
                    <div className="flex h-full w-full flex-col items-center justify-center gap-2 bg-slate-950 p-4 text-center">
                      <User className="h-10 w-10 text-sky-400" />
                      <span className="font-display text-sm font-semibold text-white">
                        {PORTFOLIO_CONFIG.name}
                      </span>
                    </div>
                  )}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent"
                  />
                  <div className="absolute bottom-0 left-0 right-0 p-5">
                    <p className="font-display text-lg font-bold text-white">
                      {PORTFOLIO_CONFIG.name}
                    </p>
                    <p className="mt-0.5 text-xs text-sky-300">{PORTFOLIO_CONFIG.role}</p>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Kolom Kanan: Judul Kontak + 2 Baris Kartu Sosial Media & Email */}
          <div className="md:col-span-7 lg:col-span-8">
            <Reveal yOffset={24} delayMs={100}>
              <h2
                className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-[2.6rem] lg:leading-[1.15]"
                style={{ textWrap: 'balance' }}
              >
                {PORTFOLIO_CONFIG.contact.heading}
              </h2>
            </Reveal>

            {/* Grid 2 Baris Kebawah untuk Sosial Media & Email */}
            <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-3">
              {contactChannels.map((channel, idx) => (
                <Reveal
                  key={channel.label}
                  yOffset={20}
                  delayMs={160 + idx * 60}
                  className={channel.colSpanClass}
                >
                  <a
                    href={channel.href}
                    target={channel.isMail ? undefined : '_blank'}
                    rel={channel.isMail ? undefined : 'noopener noreferrer'}
                    className="group flex min-h-[72px] items-center justify-between rounded-xl border border-slate-800 bg-slate-900 px-5 py-4 shadow-sm transition-colors hover:border-sky-400"
                  >
                    <div className="min-w-0 pr-3">
                      <p className="text-sm font-semibold text-white group-hover:text-sky-400">
                        {channel.label}
                      </p>
                      <p className="mt-0.5 truncate text-xs text-slate-400">{channel.handle}</p>
                    </div>
                    {channel.isMail ? (
                      <Mail className="h-4 w-4 shrink-0 text-slate-400 transition-colors group-hover:text-sky-400" />
                    ) : (
                      <ArrowUpRight className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-sky-400" />
                    )}
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
