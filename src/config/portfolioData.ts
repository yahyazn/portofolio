/**
 * ============================================================================
 * KONFIGURASI DATA & KONTEN PORTOFOLIO
 * ============================================================================
 * Ubah file ini untuk menyesuaikan nama, bio, foto profil, CV PDF, pendidikan,
 * pengalaman, tools, proyek, sertifikat, penghargaan, serta informasi kontak Anda.
 */

import type { TimelineLogoKey } from '../components/TimelineLogos';

export type PortfolioFolderId = 'project' | 'certificate' | 'awards';

export interface PortfolioEntry {
  id: string;
  folder: PortfolioFolderId;
  title: string;
  category: string;
  year: string;
  issuerOrClient: string;
  summary: string;
  explanation: string;
  tags: string[];
  imageUrl?: string;
  proceduralVisual?: boolean;
  /**
   * Jika `published: true` dan `url` diisi, tombol "Open" langsung membuka tautan proyek.
   * Jika `published: false`, tombol "Open" menampilkan modal penjelasan tanpa tautan publik.
   */
  published: boolean;
  url?: string;
}

export interface TimelineEntryItem {
  id: string;
  organization: string;
  title: string;
  period?: string;
  logoKey: TimelineLogoKey;
  /**
   * SESUAIKAN: Isi dengan path gambar logo sekolah/tempat kerja/tool di folder public/
   * (misal '/logos/kampus.png') untuk mengganti logo vektor bawaan.
   */
  logoUrl?: string;
}

export interface SocialLink {
  label: string;
  href: string;
  handle: string;
}

export const PORTFOLIO_CONFIG = {
  // Identitas utama
  name: 'Yahya Zarkasi Nur',
  shortMark: 'Yahya ZN',
  role: 'Web & Mobile Developer · IoT & Computer Vision',
  location: 'Lamongan, Jawa Timur · Terbuka untuk Kolaborasi',

  // Teks utama pada bagian Beranda (Home)
  hero: {
    headlinePrefix:
      'Membangun aplikasi mobile, web, dan pengalaman digital yang fungsional.',
    headlineHighlight: 'Yahya Zarkasi Nur',
    subheadline:
      'Mahasiswa S1 Teknik Komputer yang berfokus pada pengembangan aplikasi Flutter, web, UI/UX, serta mikrokontroler — memadukan logika teknis dengan desain yang mudah digunakan.',
  },

  // Musik latar (diputar di seluruh halaman, fade-in saat mulai)
  music: {
    enabled: true,
    src: '/music/waking-up-together-with-you.mp3',
    title: 'Waking Up Together With You',
    artist: 'Ardhito Pramono',
    targetVolume: 0.4,
    fadeInMs: 2500,
    loop: true,
    autoplay: true,
  },

  // Bagian About me (nama, deskripsi singkat, pendidikan, pengalaman, tools, dan link PDF CV)
  about: {
    tilt: {
      maxTiltDeg: 14,
    },
    portraitUrl: '/profile_yahya.jpg',
    // File CV ada di folder public/
    cvUrl: '/cv-yahya-zarkasi-nur.pdf',
    shortBio:
      'Mahasiswa semester tujuh S1 Teknik Komputer yang berfokus pada pengembangan aplikasi mobile dan web, UI/UX, serta integrasi IoT dan computer vision. Berpengalaman membangun aplikasi Flutter, platform web React/Next.js, dashboard monitoring, prototipe Figma, dan perangkat IoT berbasis ESP32. Aktif memimpin organisasi, mudah beradaptasi, dan terbiasa menerjemahkan kebutuhan pengguna menjadi solusi digital yang fungsional.',
    education: [
      {
        id: 'edu-1',
        organization: 'Universitas Muhammadiyah Lamongan',
        title: 'S1 Teknik Komputer · IPK 3.93/4.00',
        period: '2023 – Sekarang',
        logoKey: 'campus-ui',
        logoUrl: '/logos/umla.png',
      },
      {
        id: 'edu-2',
        organization: 'SMA Negeri 1 Mantup',
        title: 'MIPA',
        period: '2020 – 2023',
        logoKey: 'school-sman',
      },
    ] as TimelineEntryItem[],
    experiences: [
      {
        id: 'exp-1',
        organization: 'HIMAKOM UMLA',
        title: 'Ketua',
        period: '2025 – 2026',
        logoKey: 'work-komunitas',
        logoUrl: '/logos/himakom.png',
      },
      {
        id: 'exp-2',
        organization: 'HMI Komisariat Mbah Lamong',
        title: 'Ketua Bidang Pengembangan Keterampilan & Kewirausahaan',
        period: '2025 – 2026',
        logoKey: 'work-komunitas',
        logoUrl: '/logos/hmi.png',
      },
      {
        id: 'exp-3',
        organization: 'Ikatan Pelajar Muhammadiyah Cabang Mantup',
        title: 'Ketua',
        period: '2023 – Sekarang',
        logoKey: 'work-komunitas',
        logoUrl: '/logos/ipm.png',
      },
    ] as TimelineEntryItem[],
    tools: [
      {
        id: 'tool-flutter',
        organization: 'Flutter',
        title: 'Framework UI Cross-platform',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/flutter.svg',
      },
      {
        id: 'tool-dart',
        organization: 'Dart',
        title: 'Bahasa Pemrograman Flutter',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/dart.svg',
      },
      {
        id: 'tool-figma',
        organization: 'Figma',
        title: 'Desain UI & Prototipe',
        logoKey: 'tool-figma',
        logoUrl: '/logos/tools/figma.svg',
      },
      {
        id: 'tool-python',
        organization: 'Python',
        title: 'Analisis Data & Backend',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/python.svg',
      },
      {
        id: 'tool-nextjs',
        organization: 'Next.js',
        title: 'Framework Web React',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/nextjs.svg',
      },
      {
        id: 'tool-react',
        organization: 'React',
        title: 'Antarmuka Web Interaktif',
        logoKey: 'tool-react',
        logoUrl: '/logos/tools/react.svg',
      },
      {
        id: 'tool-nodejs',
        organization: 'Node.js',
        title: 'API & Backend',
        logoKey: 'tool-nodejs',
        logoUrl: '/logos/tools/nodejs.svg',
      },
      {
        id: 'tool-mysql',
        organization: 'MySQL',
        title: 'Basis Data Relasional',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/mysql.svg',
      },
      {
        id: 'tool-arduino',
        organization: 'Arduino IDE',
        title: 'Mikrokontroler',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/arduino.svg',
      },
      {
        id: 'tool-esp32',
        organization: 'ESP32',
        title: 'IoT & Embedded',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/espressif.svg',
      },
      {
        id: 'tool-html',
        organization: 'HTML',
        title: 'Struktur Web',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/html5.svg',
      },
      {
        id: 'tool-css',
        organization: 'CSS',
        title: 'Styling & Layout',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/css3.svg',
      },
      {
        id: 'tool-git',
        organization: 'Git',
        title: 'Version Control',
        logoKey: 'tool-generic',
        logoUrl: '/logos/tools/git.svg',
      },
    ] as TimelineEntryItem[],
  },

  // 3 Folder Portofolio (Project, Certificate, Awards)
  folders: [
    {
      id: 'project' as PortfolioFolderId,
      label: 'Projects',
      subtitle: 'Aplikasi mobile, web & dashboard yang saya bangun',
    },
    {
      id: 'certificate' as PortfolioFolderId,
      label: 'Certificates',
      subtitle: 'Pelatihan & sertifikasi teknis',
    },
    {
      id: 'awards' as PortfolioFolderId,
      label: 'Awards',
      subtitle: 'Prestasi & penghargaan',
    },
  ],

  portfolioItems: [
    // --- FOLDER: PROJECT ---
    {
      id: 'adven-matter',
      folder: 'project',
      title: 'ADVEN MATTER',
      category: 'Web Edukasi 3D',
      year: '2026',
      issuerOrClient: 'Proyek Mandiri',
      summary:
        'Media pembelajaran sains interaktif berbasis eksplorasi dan simulasi 3D tentang perubahan wujud benda untuk murid kelas 4 SD/MI.',
      explanation:
        'Menjelajahi mencair, membeku, menguap, mengembun, menyublim, dan mengkristal dalam laboratorium 3D interaktif. Dibangun dengan React, TypeScript, Tailwind CSS, Three.js, dan Gemini API. Repo: github.com/yahyazn/simulasi-perubahan-jenis-benda',
      tags: ['React', 'TypeScript', 'Three.js', 'Tailwind CSS', 'Gemini API'],
      imageUrl: '/advenmatter.jpg',
      published: true,
      url: 'https://advenmatter.vercel.app/',
    },
    {
      id: 'wagos',
      folder: 'project',
      title: 'Wagos',
      category: 'Web App (In Progress)',
      year: '2026',
      issuerOrClient: 'Proyek Mandiri',
      summary:
        'Website pemesanan yang sedang dikembangkan dengan Next.js dan Node.js.',
      explanation:
        'Proyek web pemesanan yang tengah dikembangkan menggunakan Next.js pada sisi antarmuka dan Node.js untuk layanan backend. Masih dalam tahap pengembangan aktif.',
      tags: ['Next.js', 'Node.js'],
      imageUrl: '/wagos.jpg',
      published: false,
    },
    {
      id: 'aeris',
      folder: 'project',
      title: 'AERIS',
      category: 'IoT & Mikrokontroler',
      year: '2026',
      issuerOrClient: 'Proyek Kuliah',
      summary:
        'Alat monitoring kualitas udara real-time berbasis IoT — AERIS (Air Environment Real-Time Intelligent Sensor) — yang diimplementasikan di Desa Sidokelar.',
      explanation:
        'AERIS (Air Environment Real-Time Intelligent Sensor) adalah perangkat IoT untuk memantau kualitas udara secara real-time. Perangkat membaca parameter lingkungan melalui sensor, menampilkan status kualitas udara di layar, dan mengirim data ke dashboard untuk pemantauan. Diimplementasikan di Desa Sidokelar sebagai proyek mata kuliah untuk mendukung pemantauan lingkungan warga. Dibangun menggunakan mikrokontroler dan sensor kualitas udara.',
      tags: ['IoT', 'ESP32', 'Sensor Kualitas Udara', 'Monitoring Real-Time'],
      imageUrl: '/aeris.jpg',
      published: false,
    },
    {
      id: 'nutrisi-ompreng-mbg',
      folder: 'project',
      title: 'Estimasi Nutrisi 1 Ompreng MBG',
      category: 'AI Computer Vision',
      year: '2026',
      issuerOrClient: 'Proyek Kuliah — Kecerdasan Tiruan',
      summary:
        'Estimasi kandungan gizi satu ompreng MBG dari foto: model YOLO mendeteksi komponen makanan, lalu menghitung kalori, protein, lemak, dan karbohidrat per item beserta totalnya.',
      explanation:
        'Pengguna mengunggah atau memotret ompreng, memilih ukuran porsi (Kecil/Sedang/Besar), dan mengatur ambang confidence. Backend FastAPI + Ultralytics YOLO mendeteksi komponen (nasi, ayam, telur, tempe, tahu, sayur, dan lainnya), mencocokkannya dengan dataset nutrisi, lalu mengembalikan bounding box, gizi per item, dan total. Antarmuka Next.js 16 + Tailwind CSS v4 menampilkan hasil deteksi dan ringkasan nutrisi. Dibuat untuk tugas mata kuliah Kecerdasan Tiruan.',
      tags: ['Next.js', 'TypeScript', 'Tailwind CSS', 'FastAPI', 'Python', 'YOLO', 'Computer Vision'],
      imageUrl: '/mbg.jpg',
      published: false,
    },
    {
      id: 'si-skrining-tb',
      folder: 'project',
      title: 'SI-Skrining TB',
      category: 'Web Kesehatan (Prototipe)',
      year: '2026',
      issuerOrClient: 'Proyek Mandiri',
      summary:
        'Prototipe website edukasi dan skrining awal TB dengan tiga menu: Beranda, Tentang TB, dan Skrining Mandiri.',
      explanation:
        'Prototipe UI/UX dan alur interaksi (bukan alat diagnosis klinis), dibangun dengan React 18, Vite, Tailwind CSS, React Router, dan Lucide React. Repo: github.com/yahyazn/skrining-tb',
      tags: ['React', 'Vite', 'Tailwind CSS', 'React Router'],
      imageUrl: '/skrining-tb.jpg',
      published: true,
      url: 'https://skrining-tb.vercel.app/',
    },
    {
      id: 'ruang-belajar',
      folder: 'project',
      title: 'Ruang Belajar',
      category: 'Platform E-Learning',
      year: '2026',
      issuerOrClient: 'Proyek Mandiri',
      summary:
        'Platform e-learning SD–SMA tempat guru mengunggah Materi, LKPD, dan Game; siswa mengakses materi, mengunduh LKPD, lalu mengirim hasilnya.',
      explanation:
        'Portal siswa dan dashboard guru (login PIN, kelola konten, tugas masuk). Stack React 19 + TypeScript, Vite 8, Tailwind CSS v4, dengan backend opsional Google Apps Script + Google Drive. Repo: github.com/yahyazn/ruang-belajar',
      tags: ['React', 'TypeScript', 'Tailwind CSS', 'Google Apps Script'],
      imageUrl: '/ruang-belajar.jpg',
      published: true,
      url: 'https://ruang-belajar-three.vercel.app/',
    },
    {
      id: 'web-monitoring-rscm',
      folder: 'project',
      title: 'Web Monitoring Kinerja Departemen RS Citra Medika Lamongan',
      category: 'Web Dashboard',
      year: '2025',
      issuerOrClient: 'RS Citra Medika Lamongan',
      summary:
        'Dashboard berbasis web untuk memantau kinerja departemen secara real-time dengan visualisasi data yang mudah dipahami.',
      explanation:
        'Dibangun menggunakan Python dan Streamlit, terhubung ke database MySQL untuk menampilkan indikator kinerja departemen rumah sakit. Proyek ini masih bersifat internal sehingga tautan publik belum tersedia.',
      tags: ['Python', 'Streamlit', 'MySQL'],
      proceduralVisual: true,
      published: false,
    },
    {
      id: 'totpedia',
      folder: 'project',
      title: 'Totpedia',
      category: 'Aplikasi Mobile',
      year: '2025',
      issuerOrClient: 'Proyek Mandiri',
      summary:
        'Aplikasi edukasi anak usia 3–7 tahun dengan materi, progres belajar, dan penilaian yang dikelola admin.',
      explanation:
        'Aplikasi mobile dibangun dengan Flutter dan Dart untuk membantu anak belajar melalui materi interaktif, sementara admin mengelola konten, memantau progres, dan menilai hasil belajar.',
      tags: ['Flutter', 'Dart'],
      proceduralVisual: true,
      published: false,
    },
    {
      id: 'lambe-streaming',
      folder: 'project',
      title: 'Lambe Streaming',
      category: 'UI/UX Design',
      year: '2024',
      issuerOrClient: 'Proyek Desain',
      summary:
        'Desain antarmuka aplikasi streaming film, anime, dan TV dengan tema hijau-hitam.',
      explanation:
        'Prototipe UI/UX aplikasi streaming dibuat di Figma, mengeksplorasi tata letak, navigasi, dan identitas visual bertema hijau-hitam yang terinspirasi aplikasi populer.',
      tags: ['Figma', 'UI/UX'],
      proceduralVisual: true,
      published: false,
    },
    {
      id: 'monitoring-suhu-esp32',
      folder: 'project',
      title: 'Alat Monitoring Suhu & Kelembaban',
      category: 'IoT & Mikrokontroler',
      year: '2024',
      issuerOrClient: 'Proyek Kuliah',
      summary:
        'Alat pemantau suhu dan kelembaban menggunakan mikrokontroler ESP32 dan sensor DHT11.',
      explanation:
        'Proyek mata kuliah yang memanfaatkan ESP32 dan sensor DHT11 untuk membaca serta memantau suhu dan kelembaban secara berkala.',
      tags: ['ESP32', 'Arduino IDE', 'DHT11'],
      proceduralVisual: true,
      published: false,
    },

    // --- FOLDER: CERTIFICATE ---
    {
      id: 'asean-dse-2024',
      folder: 'certificate',
      title: 'ASEAN Data Science Explorers 2024 (Enablement Session)',
      category: 'Sertifikat Data & Analitik',
      year: '2024',
      issuerOrClient: 'ASEAN Foundation & SAP',
      summary:
        'Pelatihan penggunaan SAP Analytics Cloud dan SAP Build Apps untuk menganalisis isu sosial-ekonomi ASEAN berbasis data.',
      explanation:
        'Mengikuti pelatihan daring SAP Analytics Cloud dan SAP Build Apps untuk menganalisis isu sosial-ekonomi ASEAN secara berbasis data. No. sertifikat: 1395/SERT/24-DSI-212/V/2024.',
      tags: ['SAP Analytics', 'SAP Build Apps', 'Data Analytics'],
      imageUrl: '/certificates/asean-data-science-2024.jpg',
      published: true,
      url: '/certificates/asean-data-science-2024.pdf',
    },
    {
      id: 'myskill-python-2025',
      folder: 'certificate',
      title: 'Short Class MySkill: Python Introduction for Data Analysis',
      category: 'Sertifikat Pemrograman',
      year: '2025',
      issuerOrClient: 'MySkill',
      summary:
        'Mempelajari dasar Python, struktur data, kondisi, perulangan, dan fungsi untuk analisis data sederhana.',
      explanation:
        'Kelas singkat yang membahas dasar-dasar Python, struktur data, kondisi, perulangan, dan fungsi untuk keperluan analisis data sederhana. Diterbitkan MySkill (PT Linimuda Inspirasi Negeri) pada 6 Januari 2025. No. sertifikat: 212397/DTA/LM/01/2025.',
      tags: ['Python', 'Data Analysis'],
      imageUrl: '/certificates/myskill-python-2025.jpg',
      published: true,
      url: '/certificates/myskill-python-2025.pdf',
    },

    // --- FOLDER: AWARDS ---
    {
      id: 'pramuka-penegak-garuda-2022',
      folder: 'awards',
      title: 'Pramuka Penegak Garuda 2022',
      category: 'Prestasi Kepramukaan',
      year: '2022',
      issuerOrClient: 'Kwartir Cabang Lamongan',
      summary:
        'Meraih tingkat tertinggi Pramuka Penegak, yaitu Pramuka Penegak Garuda, di Lamongan.',
      explanation:
        'Pencapaian ini diraih melalui keaktifan sebagai pengurus ekstrakurikuler pramuka di SMA Negeri 1 Mantup hingga mencapai tingkat Penegak Garuda pada tahun 2022.',
      tags: ['Kepramukaan', 'Kepemimpinan'],
      proceduralVisual: true,
      published: false,
    },
  ] as PortfolioEntry[],

  // Detail kontak dan tautan media sosial
  contact: {
    email: 'zarkasinuryahya@gmail.com',
    heading: 'Terbuka untuk Kolaborasi & Peluang Baru',
    socials: [
      {
        label: 'GitHub',
        href: 'https://github.com/yahyazn',
        handle: '@yahyazn',
      },
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/yahyazarkasinur27/',
        handle: '/in/yahyazarkasinur27',
      },
      {
        label: 'WhatsApp',
        href: 'https://wa.me/62859175761678',
        handle: '+62 859-1757-61678',
      },
    ] as SocialLink[],
  },
};
