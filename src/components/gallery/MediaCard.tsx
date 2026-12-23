import type { GalleryItem } from "../../data/types";

type MediaCardProps = {
  item: GalleryItem;
  onClick?: () => void;
};

export default function MediaCard({ item, onClick }: MediaCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group card overflow-hidden text-left transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      <span className="relative block aspect-[4/3] overflow-hidden bg-slate-100">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />
        {item.category && (
          <span className="absolute left-3 top-3 chip bg-white/90 text-brand-navy shadow-sm">
            {item.category}
          </span>
        )}
      </span>
      <span className="block p-4">
        <span className="line-clamp-2 block text-sm font-bold text-brand-navy">
          {item.title}
        </span>
        {item.date && (
          <span className="mt-1 block text-xs text-slate-500">{item.date}</span>
        )}
      </span>
    </button>
  );
}
