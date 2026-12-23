import PageHero from "../components/sections/PageHero";
import GalleryGrid from "../components/gallery/GalleryGrid";
import { galleryItems } from "../data/gallery";

export default function Galeri() {
  return (
    <>
      <PageHero
        eyebrow="Galeri"
        title="Galeri Kegiatan"
        description="Semua dokumentasi dalam satu tempat: prestasi, berita, alumni, dan karier."
      />

      <section className="container-page py-14">
        <GalleryGrid items={galleryItems} columns={4} />
      </section>
    </>
  );
}
