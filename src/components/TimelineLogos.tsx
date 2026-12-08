import React, { useState } from 'react';

export type TimelineLogoKey =
  | 'campus-ui'
  | 'academy-bangkit'
  | 'course-threejs'
  | 'school-sman'
  | 'work-studio'
  | 'work-nusantara'
  | 'work-karya'
  | 'work-komunitas'
  | 'tool-react'
  | 'tool-threejs'
  | 'tool-tailwind'
  | 'tool-figma'
  | 'tool-nodejs'
  | 'tool-gsap'
  | 'tool-generic';

interface TimelineLogoProps {
  logoKey: TimelineLogoKey;
  logoUrl?: string;
  alt: string;
}

const renderVectorLogo = (logoKey: TimelineLogoKey): React.ReactNode => {
  switch (logoKey) {
    /* --- LOGO SEKOLAH / KAMPUS --- */
    case 'campus-ui':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 3L3 7.5L12 12L21 7.5L12 3Z"
            fill="#eab308"
            stroke="#a16207"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
          <path
            d="M6.5 10.5V15.5C6.5 17.2 9 19 12 19C15 19 17.5 17.2 17.5 15.5V10.5"
            stroke="#0284c7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <circle cx="19.5" cy="13.5" r="1.2" fill="#0284c7" />
        </svg>
      );
    case 'academy-bangkit':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M12 3L4 19H9.5L12 13.5L14.5 19H20L12 3Z" fill="#dc2626" />
          <circle cx="12" cy="9.5" r="2" fill="#0ea5e9" />
        </svg>
      );
    case 'course-threejs':
    case 'tool-threejs':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M4.5 5.5L19.5 9.5L9.5 19.5L4.5 5.5Z"
            stroke="#0f172a"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 7.5L14.5 14.5L7.5 12.5L12 7.5Z"
            stroke="#0284c7"
            strokeWidth="1.4"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'school-sman':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 3L19 6V12C19 16.4 16 19.8 12 21C8 19.8 5 16.4 5 12V6L12 3Z"
            fill="#e0f2fe"
            stroke="#0284c7"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
          <path
            d="M12 7V15M8.5 11H15.5"
            stroke="#0369a1"
            strokeWidth="1.6"
            strokeLinecap="round"
          />
        </svg>
      );

    /* --- LOGO TEMPAT KERJA --- */
    case 'work-studio':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <rect x="4" y="4" width="7" height="7" rx="1.5" fill="#0284c7" />
          <rect x="13" y="4" width="7" height="7" rx="3.5" fill="#38bdf8" />
          <rect x="4" y="13" width="7" height="7" rx="3.5" fill="#65a30d" />
          <rect x="13" y="13" width="7" height="7" rx="1.5" fill="#0f172a" />
        </svg>
      );
    case 'work-nusantara':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="8" stroke="#0284c7" strokeWidth="1.8" />
          <path
            d="M12 6.5L14.6 12L12 17.5L9.4 12L12 6.5Z"
            fill="#0ea5e9"
            stroke="#0369a1"
            strokeWidth="1.2"
          />
        </svg>
      );
    case 'work-karya':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 3L20 7.5V16.5L12 21L4 16.5V7.5L12 3Z"
            fill="#ecfccb"
            stroke="#65a30d"
            strokeWidth="1.7"
            strokeLinejoin="round"
          />
          <path d="M12 12L20 7.5M12 12V21M12 12L4 7.5" stroke="#4d7c0f" strokeWidth="1.4" />
        </svg>
      );
    case 'work-komunitas':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="6.5" r="2.5" fill="#0284c7" />
          <circle cx="6.5" cy="16.5" r="2.5" fill="#65a30d" />
          <circle cx="17.5" cy="16.5" r="2.5" fill="#0ea5e9" />
          <path
            d="M10.8 8.6L7.7 14.3M13.2 8.6L16.3 14.3M9 16.5H15"
            stroke="#64748b"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </svg>
      );

    /* --- LOGO TOOLS --- */
    case 'tool-react':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="2.1" fill="#0ea5e9" />
          <ellipse cx="12" cy="12" rx="9" ry="3.6" stroke="#0284c7" strokeWidth="1.4" />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(60 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
          <ellipse
            cx="12"
            cy="12"
            rx="9"
            ry="3.6"
            transform="rotate(120 12 12)"
            stroke="#0284c7"
            strokeWidth="1.4"
          />
        </svg>
      );
    case 'tool-tailwind':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M6.5 10.5C7.3 7.5 9.2 6 12 6C16.2 6 16.7 9 18.8 9.5C20.2 9.8 21.4 9.3 22.3 8.1C21.5 11.1 19.6 12.6 16.8 12.6C12.6 12.6 12.1 9.6 10 9.1C8.6 8.8 7.4 9.3 6.5 10.5ZM2.7 16.5C3.5 13.5 5.4 12 8.2 12C12.4 12 12.9 15 15 15.5C16.4 15.8 17.6 15.3 18.5 14.1C17.7 17.1 15.8 18.6 13 18.6C8.8 18.6 8.3 15.6 6.2 15.1C4.8 14.8 3.6 15.3 2.7 16.5Z"
            fill="#0ea5e9"
          />
        </svg>
      );
    case 'tool-figma':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path d="M9 4H12V9H9C7.6 9 6.5 7.9 6.5 6.5C6.5 5.1 7.6 4 9 4Z" fill="#f24e1e" />
          <path d="M12 4H15C16.4 4 17.5 5.1 17.5 6.5C17.5 7.9 16.4 9 15 9H12V4Z" fill="#ff7262" />
          <path d="M9 9H12V14H9C7.6 14 6.5 12.9 6.5 11.5C6.5 10.1 7.6 9 9 9Z" fill="#a259ff" />
          <circle cx="14.75" cy="11.5" r="2.5" fill="#1abcfe" />
          <path
            d="M9 14H12V16.8C12 18.3 10.8 19.5 9.25 19.5C7.7 19.5 6.5 18.3 6.5 16.75C6.5 15.2 7.6 14 9 14Z"
            fill="#0acf83"
          />
        </svg>
      );
    case 'tool-nodejs':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M12 3L19.8 7.5V16.5L12 21L4.2 16.5V7.5L12 3Z"
            fill="#65a30d"
            stroke="#4d7c0f"
            strokeWidth="1.2"
          />
          <circle cx="12" cy="12" r="3" fill="#ffffff" />
        </svg>
      );
    case 'tool-generic':
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <rect
            x="4"
            y="4"
            width="16"
            height="16"
            rx="4"
            fill="#f1f5f9"
            stroke="#94a3b8"
            strokeWidth="1.4"
          />
          <path
            d="M9.5 9L7 12L9.5 15M14.5 9L17 12L14.5 15"
            stroke="#0ea5e9"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      );
    case 'tool-gsap':
    default:
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" aria-hidden="true">
          <path
            d="M13.5 3L5.5 13.5H11.5L10.5 21L18.5 10.5H12.5L13.5 3Z"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="1.3"
            strokeLinejoin="round"
          />
        </svg>
      );
  }
};

export const TimelineLogo: React.FC<TimelineLogoProps> = ({ logoKey, logoUrl, alt }) => {
  const [imgError, setImgError] = useState(false);

  if (logoUrl && !imgError) {
    return (
      <img
        src={logoUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="h-4 w-4 rounded-sm object-contain"
      />
    );
  }

  return <>{renderVectorLogo(logoKey)}</>;
};
