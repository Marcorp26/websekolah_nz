import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "motion/react";
import { stats } from "../data/site";
import { prestasiItems } from "../data/prestasi";
import { beritaItems } from "../data/berita";
import GalleryGrid from "../components/gallery/GalleryGrid";
import SectionTitle from "../components/sections/SectionTitle";
import CtaPpdb from "../components/sections/CtaPpdb";

const HeroScene = lazy(() => import("../components/three/HeroScene"));

function HeroVisual() {
  const reducedMotion = useReducedMotion();
  const fallback = (
    <div className="flex h-full items-center justify-center">
      <img
        src="/img/logo.png"
        alt="Logo Nuruzzaman"
        className="h-56 w-56 object-contain sm:h-72 sm:w-72"
      />
    </div>
  );

  if (reducedMotion) return fallback;

  return (
    <Suspense fallback={fallback}>
      <HeroScene />
    </Suspense>
  );
}

export default function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-b from-brand-cream via-white to-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-32 top-0 h-96 w-96 rounded-full bg-brand-green/10 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-40 h-72 w-72 rounded-full bg-brand-navy/5 blur-3xl"
        />

        <div className="container-page relative grid items-center gap-10 py-14 lg:grid-cols-[1.1fr_1fr] lg:py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <span className="chip">SMP – SMA Terpadu</span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] text-brand-navy sm:text-5xl">
              Generasi <span className="text-brand-green">Qur'ani</span>,
              Berprestasi, Siap Berkarya
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600">
              Selamat datang di Nuruzzaman Islamic Boarding School. Kami membina
              santri dengan pendidikan akademik, adab, dan keterampilan abad 21.
              (placeholder)
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/prestasi" className="btn-primary">
                Lihat Prestasi
                <span aria-hidden="true">→</span>
              </Link>
              <Link to="/profil" className="btn-outline">
                Tentang Sekolah
              </Link>
            </div>

            <dl className="mt-10 grid max-w-md grid-cols-3 gap-4 border-t border-slate-200 pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="order-2 text-xs text-slate-500">{stat.label}</dt>
                  <dd className="text-2xl font-extrabold text-brand-navy">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, ease: "easeOut", delay: 0.15 }}
            className="relative"
          >
            <div
              aria-hidden="true"
              className="absolute inset-6 rounded-full bg-gradient-to-br from-brand-green/15 to-brand-navy/10 blur-2xl"
            />
            <div className="relative h-72 sm:h-96 lg:h-[420px]">
              <HeroVisual />
            </div>
          </motion.div>
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Prestasi"
            title="Kabar membanggakan dari santri"
            description="Sepilihan capaian terbaru dari santri Nuruzzaman. (placeholder)"
          />
          <Link
            to="/prestasi"
            className="text-sm font-semibold text-brand-green transition hover:text-brand-green-dark"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="mt-8">
          <GalleryGrid items={prestasiItems} columns={2} />
        </div>
      </section>

      <section className="container-page mt-16 sm:mt-20">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <SectionTitle
            eyebrow="Berita"
            title="Kegiatan & dokumentasi terbaru"
            description="Olimpiade, hari besar Islam, dan kolaborasi seni santri. (placeholder)"
          />
          <Link
            to="/berita"
            className="text-sm font-semibold text-brand-green transition hover:text-brand-green-dark"
          >
            Lihat semua →
          </Link>
        </div>
        <div className="mt-8">
          <GalleryGrid items={beritaItems.slice(0, 3)} columns={3} />
        </div>
      </section>

      <CtaPpdb />
    </>
  );
}
