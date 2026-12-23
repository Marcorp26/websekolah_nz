import { useState } from "react";
import PageHero from "../components/sections/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import { beritaCategories, beritaItems, type BeritaCategory } from "../data/berita";

const filters = ["Semua", ...beritaCategories] as const;
type Filter = (typeof filters)[number];

export default function Berita() {
  const [filter, setFilter] = useState<Filter>("Semua");

  const filtered =
    filter === "Semua"
      ? beritaItems
      : beritaItems.filter(
          (item) => item.category === (filter as BeritaCategory),
        );

  return (
    <>
      <PageHero
        eyebrow="Berita"
        title="Kegiatan & Dokumentasi"
        description="Kumpulan dokumentasi kegiatan santri: olimpiade, hari besar Islam, dan art collaboration."
      />

      <section className="container-page py-14">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter kategori">
          {filters.map((option) => (
            <button
              key={option}
              type="button"
              onClick={() => setFilter(option)}
              aria-pressed={filter === option}
              className={`rounded-full px-4 py-2 text-sm font-semibold transition ${
                filter === option
                  ? "bg-brand-navy text-white shadow-sm"
                  : "border border-slate-200 bg-white text-slate-600 hover:border-brand-green hover:text-brand-green"
              }`}
            >
              {option}
            </button>
          ))}
        </div>

        <div className="mt-8">
          <GalleryGrid items={filtered} columns={3} />
        </div>
      </section>
    </>
  );
}
