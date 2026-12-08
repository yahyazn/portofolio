# Portofolio Interaktif Modern

Website portofolio responsif 60fps yang dibangun menggunakan **React 19**, **TypeScript**, **Three.js**, **Lenis**, dan **Tailwind CSS v4**.

## Struktur Folder

```text
├── public/
│   └── cv-raka-pratama.pdf            # File PDF CV Anda (ganti dengan PDF CV asli)
├── index.html                         # Metadata dokumen & Google Fonts (Outfit & Plus Jakarta Sans)
├── src/
│   ├── main.tsx                       # Titik masuk aplikasi React
│   ├── index.css                      # Token tipografi, animasi melayang & tema dasar terang
│   ├── App.tsx                        # Smooth scroll Lenis & tata letak 4 bagian
│   ├── config/
│   │   └── portfolioData.ts           # Pusat konfigurasi nama, bio, pengalaman, tools, folder & kontak
│   ├── utils/
│   │   └── webgl.ts                   # Deteksi WebGL, preferensi gerak & utilitas render
│   ├── assets/images/                 # Aset gambar lokal
│   └── components/
│       ├── Header.tsx                 # Navbar bersih
│       ├── HeroConstellation.tsx      # Beranda: latar gelombang 3D interaktif
│       ├── WaveFieldCanvas.tsx        # Komponen kanvas gelombang shader Three.js
│       ├── AboutSection.tsx           # About me: nama, deskripsi, pengalaman, tools & View CV
│       ├── TiltPhotoCard.tsx          # Kartu foto profil dengan kemiringan 3D halus
│       ├── PortfolioSection.tsx       # Portofolio: zoom-through & 3 folder (Project, Certificate, Awards)
│       ├── ProjectCard.tsx            # Kartu ringkas dengan tombol Open
│       ├── ProceduralLatticePreview.tsx # Kanvas gelombang harmonik prosedural
│       ├── ProjectModal.tsx           # Modal penjelasan untuk item yang belum dipublikasikan
│       ├── ContactSection.tsx         # Kontak: foto di kiri & kartu email/sosmed di kanan
│       ├── ContactWaveCanvas.tsx      # Pembungkus kanvas gelombang di Kontak
│       └── Footer.tsx                 # Footer terpusat
```

## Kustomisasi Konten

1. **CV PDF**: Ganti file `public/cv-raka-pratama.pdf` dengan dokumen CV PDF Anda atau ubah `about.cvUrl` di `src/config/portfolioData.ts`.
2. **Identitas & About me**: Edit `name`, `role`, `about.shortBio`, `about.experiences`, dan `about.tools` di `src/config/portfolioData.ts`.
3. **3 Folder Portofolio (`project`, `certificate`, `awards`)**:
   - Tambahkan item ke `portfolioItems` dengan `folder: 'project' | 'certificate' | 'awards'`.
   - Atur `published: true` dan isi `url` agar tombol **Open** langsung mengarahkan ke tautan proyek/sertifikat/penghargaan.
   - Atur `published: false` agar tombol **Open** menampilkan modal penjelasan proyek secara langsung.

## Menjalankan Secara Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di peramban Anda.
