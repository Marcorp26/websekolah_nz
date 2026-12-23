import type { GalleryItem } from "./types";

export const beritaCategories = [
  "Olimpiade",
  "Hari Besar Islam",
  "Art Collaboration",
] as const;

export type BeritaCategory = (typeof beritaCategories)[number];

export type BeritaItem = GalleryItem & {
  category: BeritaCategory;
  date: string;
  excerpt: string;
};

// TODO: ganti judul, tanggal, dan ringkasan dengan berita asli.
export const beritaItems: BeritaItem[] = [
  {
    id: "olimpiade-1",
    title: "Santri Nuruzzaman berlaga di OSN (placeholder)",
    image: "/img/olimpiade/wow.webp",
    category: "Olimpiade",
    date: "Jan 2026",
    excerpt: "Dokumentasi persiapan dan keberangkatan santri ke Olimpiade Sains Nasional.",
  },
  {
    id: "olimpiade-2",
    title: "Selamat berjuang, pejuang OSN! (placeholder)",
    image: "/img/olimpiade/mantaff.webp",
    category: "Olimpiade",
    date: "Jan 2026",
    excerpt: "Dukungan keluarga besar Nuruzzaman untuk para santri peserta OSN.",
  },
  {
    id: "olimpiade-3",
    title: "Persiapan intensif OSN 2026 (placeholder)",
    image: "/img/olimpiade/goodgame.webp",
    category: "Olimpiade",
    date: "Des 2025",
    excerpt: "Pembinaan dan latihan rutin sebelum babak olimpiade.",
  },
  {
    id: "olimpiade-4",
    title: "Semangat baru dari kelas olimpiade (placeholder)",
    image: "/img/olimpiade/good.webp",
    category: "Olimpiade",
    date: "Des 2025",
    excerpt: "Suasana belajar santri di kelas pembinaan olimpiade.",
  },
  {
    id: "hbi-1",
    title: "Dokumentasi hari besar Islam (placeholder)",
    image: "/img/hari_besar_islam/one.webp",
    category: "Hari Besar Islam",
    date: "2025",
    excerpt: "Kegiatan keagamaan santri pada momen hari besar Islam.",
  },
  {
    id: "hbi-2",
    title: "Dokumentasi hari besar Islam (placeholder)",
    image: "/img/hari_besar_islam/two.webp",
    category: "Hari Besar Islam",
    date: "2025",
    excerpt: "Kegiatan keagamaan santri pada momen hari besar Islam.",
  },
  {
    id: "hbi-3",
    title: "Dokumentasi hari besar Islam (placeholder)",
    image: "/img/hari_besar_islam/three.webp",
    category: "Hari Besar Islam",
    date: "2025",
    excerpt: "Kegiatan keagamaan santri pada momen hari besar Islam.",
  },
  {
    id: "hbi-4",
    title: "Dokumentasi hari besar Islam (placeholder)",
    image: "/img/hari_besar_islam/four.webp",
    category: "Hari Besar Islam",
    date: "2025",
    excerpt: "Kegiatan keagamaan santri pada momen hari besar Islam.",
  },
  ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((n) => ({
    id: `art-${n}`,
    title: `Art Collaboration #${n} (placeholder)`,
    image: `/img/artcollaboration/${n}.jpg`,
    category: "Art Collaboration" as const,
    date: "2023",
    excerpt: "Dokumentasi kegiatan Art Collaboration Nuruzzaman.",
  })),
];
