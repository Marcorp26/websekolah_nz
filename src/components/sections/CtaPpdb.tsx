import { Link } from "react-router-dom";

export default function CtaPpdb() {
  return (
    <section className="container-page mt-20">
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-brand-green to-emerald-800 px-6 py-12 text-center sm:px-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-16 -top-16 h-56 w-56 rounded-full bg-white/10 blur-2xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-20 -right-10 h-56 w-56 rounded-full bg-brand-gold/20 blur-2xl"
        />
        <div className="relative">
          <h2 className="text-2xl font-extrabold text-white sm:text-3xl">
            Siap bergabung bersama Nuruzzaman?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-emerald-50">
            Pendaftaran santri baru dibuka. Hubungi panitia PPDB untuk
            informasi syarat, jadwal, dan alur pendaftaran. (placeholder)
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link to="/kontak" className="btn-light">
              Hubungi PPDB
            </Link>
            <Link
              to="/profil"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-white/40 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              Lihat Profil
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
