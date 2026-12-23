import type { GalleryItem } from "./types";
import { prestasiItems } from "./prestasi";
import { beritaItems } from "./berita";
import { alumniItems } from "./alumni";
import { karierItems } from "./karier";

export const galleryItems: GalleryItem[] = [
  ...prestasiItems,
  ...beritaItems,
  ...alumniItems,
  ...karierItems,
];
