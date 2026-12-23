import PageHero from "../components/sections/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import { prestasiItems } from "../data/prestasi";

export default function Prestasi() {
  return (
    <>
      <PageHero
        eyebrow="Prestasi"
        title="Prestasi Santri"
        description="Dokumentasi capaian santri Nuruzzaman di berbagai bidang. Keterangan tiap prestasi masih placeholder."
      />

      <section className="container-page py-14">
        <GalleryGrid items={prestasiItems} columns={3} />
      </section>
    </>
  );
}
