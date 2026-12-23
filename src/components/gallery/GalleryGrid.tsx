import { useState } from "react";
import type { GalleryItem } from "../../data/types";
import MediaCard from "./MediaCard";
import Lightbox from "./Lightbox";

type GalleryGridProps = {
  items: GalleryItem[];
  columns?: 2 | 3 | 4;
};

const columnClasses = {
  2: "sm:grid-cols-2",
  3: "sm:grid-cols-2 lg:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

export default function GalleryGrid({ items, columns = 3 }: GalleryGridProps) {
  const [active, setActive] = useState<number | null>(null);

  if (items.length === 0) {
    return (
      <p className="rounded-2xl border border-dashed border-slate-300 px-6 py-12 text-center text-sm text-slate-500">
        Belum ada dokumentasi untuk ditampilkan.
      </p>
    );
  }

  return (
    <>
      <div className={`grid grid-cols-1 gap-5 ${columnClasses[columns]}`}>
        {items.map((item, index) => (
          <MediaCard
            key={item.id}
            item={item}
            onClick={() => setActive(index)}
          />
        ))}
      </div>

      {active !== null && (
        <Lightbox
          items={items}
          index={active}
          onClose={() => setActive(null)}
          onNavigate={setActive}
        />
      )}
    </>
  );
}
