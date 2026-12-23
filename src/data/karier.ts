import type { GalleryItem } from "./types";

export type KarierItem = GalleryItem & {
  position: string;
  location: string;
  type: string;
};

// TODO: ganti dengan lowongan asli. Gambar diambil dari poster di img/loker.
export const karierItems: KarierItem[] = [
  {
    id: "loker-1",
    position: "Guru Mata Pelajaran (placeholder)",
    image: "/img/loker/lok.webp",
    title: "Lowongan Guru (placeholder)",
    location: "Sukabumi (placeholder)",
    type: "Full-time",
    date: "2026",
    description: "Deskripsi lowongan masih placeholder.",
  },
  {
    id: "loker-2",
    position: "Tenaga Kependidikan (placeholder)",
    image: "/img/loker/ker.webp",
    title: "Lowongan Tenaga Kependidikan (placeholder)",
    location: "Sukabumi (placeholder)",
    type: "Full-time",
    date: "2026",
    description: "Deskripsi lowongan masih placeholder.",
  },
  {
    id: "loker-3",
    position: "Musyrif / Pembina Asrama (placeholder)",
    image: "/img/loker/ee.webp",
    title: "Lowongan Pembina Asrama (placeholder)",
    location: "Sukabumi (placeholder)",
    type: "Full-time",
    date: "2026",
    description: "Deskripsi lowongan masih placeholder.",
  },
  {
    id: "loker-4",
    position: "Staf Administrasi (placeholder)",
    image: "/img/loker/duar.webp",
    title: "Lowongan Staf Administrasi (placeholder)",
    location: "Sukabumi (placeholder)",
    type: "Full-time",
    date: "2026",
    description: "Deskripsi lowongan masih placeholder.",
  },
];
