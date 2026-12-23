import { Link } from "react-router-dom";
import { navLinks, site } from "../../data/site";

export default function Footer() {
  return (
    <footer className="mt-24 bg-brand-navy text-slate-300">
      <div className="container-page grid gap-10 py-14 md:grid-cols-[1.5fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <img
              src="/img/logo.png"
              alt="Logo Nuruzzaman"
              className="h-11 w-11 rounded-full bg-white object-contain p-1"
            />
            <div className="leading-tight">
              <p className="text-sm font-extrabold tracking-wide text-white">
                NURUZZAMAN
              </p>
              <p className="text-[11px] text-slate-400">
                Islamic Boarding School
              </p>
            </div>
          </div>
          <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-400">
            {site.description}
          </p>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            Navigasi
          </h2>
          <ul className="mt-4 space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.to}>
                <Link to={link.to} className="transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-gold">
            Kontak
          </h2>
          <ul className="mt-4 space-y-3 text-sm text-slate-400">
            <li>{site.address}</li>
            <li>
              <a href={`tel:${site.phone}`} className="transition hover:text-white">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-white">
                {site.email}
              </a>
            </li>
            <li>{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name}. Hak cipta dilindungi.
          </p>
          <p>Dibangun dengan React, Vite &amp; React Three Fiber.</p>
        </div>
      </div>
    </footer>
  );
}
