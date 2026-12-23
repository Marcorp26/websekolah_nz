import PageHero from "../components/sections/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import { alumniItems, alumniTestimonials } from "../data/alumni";

export default function Alumni() {
  return (
    <>
      <PageHero
        eyebrow="Alumni"
        title="Jejak Alumni Nuruzzaman"
        description="Cerita dan capaian alumni yang melanjutkan pendidikan ke perguruan tinggi. Konten masih placeholder."
      />

      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
          <GalleryGrid items={alumniItems} columns={2} />

          <div>
            <h2 className="text-2xl font-extrabold sm:text-3xl">
              Mereka yang sudah melangkah
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              Alumni Nuruzzaman melanjutkan studi ke berbagai perguruan tinggi
              negeri dan swasta. Halaman ini akan diisi dengan daftar alumni dan
              cerita mereka. (placeholder)
            </p>

            <div className="mt-8 space-y-4">
              {alumniTestimonials.map((item) => (
                <blockquote
                  key={item.name}
                  className="card border-l-4 border-l-brand-green p-5"
                >
                  <p className="text-sm italic leading-relaxed text-slate-600">
                    “{item.quote}”
                  </p>
                  <footer className="mt-3 text-sm">
                    <span className="font-bold text-brand-navy">{item.name}</span>
                    <span className="block text-xs text-slate-500">{item.role}</span>
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
