# Web Sekolah Nuruzzaman

Website profil sekolah (SMP–SMA Terpadu Nuruzzaman) berbasis React + Vite,
tanpa backend, dengan hero 3D menggunakan React Three Fiber.

## Menjalankan

```bash
npm install
npm run dev
```

Buka alamat yang ditampilkan Vite (biasanya http://localhost:5173).

```bash
npm run build    # cek type + build produksi ke folder dist/
npm run preview  # lihat hasil build secara lokal
```

## Struktur

```
public/img/            semua foto & logo (diakses lewat /img/...)
src/data/              konten website (placeholder, mudah diganti)
src/pages/             satu file per halaman
src/components/
  layout/              Navbar, Footer, Layout
  sections/            PageHero, SectionTitle, CtaPpdb
  gallery/             GalleryGrid, MediaCard, Lightbox
  three/               HeroScene (React Three Fiber)
```

## Mengubah konten

Hampir semua konten ada di `src/data/`:

- `site.ts` → nama sekolah, alamat, kontak, nomor WhatsApp, navigasi, statistik.
- `prestasi.ts`, `berita.ts`, `alumni.ts`, `karier.ts` → item galeri per halaman.
- `gallery.ts` → gabungan semua item untuk halaman Galeri.

Semua teks yang ditandai `TODO` / `(placeholder)` silakan diganti dengan data asli.
Foto baru cukup ditaruh di `public/img/<kategori>/` lalu dirujuk sebagai
`/img/<kategori>/nama-file.webp`.

## Deploy ke Vercel

1. Push proyek ke GitHub (buat repo baru, lalu `git add .`, `git commit`, `git push`).
2. Buka https://vercel.com → **Add New… → Project** → import repo tersebut.
3. Vercel otomatis mendeteksi Vite. Pastikan:
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Klik **Deploy**. Setelah selesai, situs langsung online.
5. Domain custom: **Project → Settings → Domains** → tambahkan domainmu.

`vercel.json` sudah berisi rewrite ke `index.html` supaya halaman seperti
`/prestasi` atau `/berita` tidak 404 saat di-refresh (penting untuk React Router).

> Catatan: paket gratis Vercel (Hobby) cukup untuk website sekolah. Tidak perlu
> backend karena semua konten statis.

## Alternatif: Firebase Hosting

Kalau nanti ingin mencoba Firebase:

```bash
npm i -g firebase-tools
firebase login
firebase init hosting   # pilih project, public dir: dist, SPA rewrite: Yes
npm run build
firebase deploy
```
