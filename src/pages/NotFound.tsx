import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <section className="container-page flex min-h-[60vh] flex-col items-center justify-center py-20 text-center">
      <p className="text-6xl font-extrabold text-brand-green">404</p>
      <h1 className="mt-4 text-2xl font-extrabold sm:text-3xl">
        Halaman tidak ditemukan
      </h1>
      <p className="mt-3 max-w-md text-sm text-slate-600">
        Alamat yang kamu buka mungkin sudah dipindahkan atau tidak pernah ada.
      </p>
      <Link to="/" className="btn-primary mt-7">
        Kembali ke Home
      </Link>
    </section>
  );
}
