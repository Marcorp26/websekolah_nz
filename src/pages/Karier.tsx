import PageHero from "../components/sections/PageHero";
import { karierItems } from "../data/karier";
import { site } from "../data/site";

export default function Karier() {
  const waLink = (position: string) =>
    `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(
      `Halo, saya ingin melamar posisi: ${position}`,
    )}`;

  return (
    <>
      <PageHero
        eyebrow="Karier"
        title="Bergabung Bersama Kami"
        description="Temukan kesempatan menjadi bagian dari Nuruzzaman. Data lowongan masih placeholder."
      />

      <section className="container-page py-14">
        <div className="grid gap-6 md:grid-cols-2">
          {karierItems.map((item) => (
            <article key={item.id} className="card overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                loading="lazy"
                className="aspect-[4/3] w-full object-cover"
              />
              <div className="p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="chip">{item.type}</span>
                  <span className="text-xs text-slate-500">{item.location}</span>
                </div>
                <h2 className="mt-3 text-lg font-bold">{item.position}</h2>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.description}
                </p>
                <a
                  href={waLink(item.position)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary mt-5 w-full sm:w-auto"
                >
                  Lamar via WhatsApp
                </a>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
