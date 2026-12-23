import PageHero from "../components/sections/PageHero";
import SectionTitle from "../components/sections/SectionTitle";
import { site } from "../data/site";

const identity = [
  { label: "Nama", value: site.name },
  { label: "Jenjang", value: "SMP – SMA (placeholder)" },
  { label: "Status", value: "Swasta / Boarding (placeholder)" },
  { label: "Alamat", value: site.address },
  { label: "Telepon", value: site.phone },
  { label: "Email", value: site.email },
];

const values = [
  {
    title: "Visi",
    body: "Menjadi lembaga pendidikan Islam terpadu yang melahirkan generasi Qur'ani, berprestasi, dan berakhlak mulia. (placeholder)",
  },
  {
    title: "Misi",
    body: "Menyelenggarakan pembelajaran akademik dan keagamaan yang seimbang, membina adab, serta mengembangkan potensi santri. (placeholder)",
  },
  {
    title: "Nilai",
    body: "Ikhlas, amanah, disiplin, dan kolaboratif dalam setiap proses pendidikan. (placeholder)",
  },
];

export default function Profil() {
  return (
    <>
      <PageHero
        eyebrow="Profil"
        title="Mengenal Nuruzzaman"
        description="Sejarah, visi misi, dan identitas sekolah. Semua teks di halaman ini masih placeholder dan akan diperbarui."
      />

      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1.4fr_1fr]">
          <div>
            <SectionTitle
              eyebrow="Sejarah"
              title="Tumbuh bersama masyarakat"
            />
            <div className="mt-5 space-y-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              <p>
                Nuruzzaman Islamic Boarding School berdiri atas kepedulian
                terhadap pendidikan Islam yang memadukan ilmu umum dan ilmu
                agama. (placeholder)
              </p>
              <p>
                Sejak awal berdiri, sekolah terus berkembang dari satu jenjang
                menjadi SMP dan SMA terpadu dengan asrama santri.
                (placeholder)
              </p>
              <p>
                Kini Nuruzzaman menjadi rumah belajar bagi santri dari berbagai
                daerah yang ingin bertumbuh secara akademik dan adab.
                (placeholder)
              </p>
            </div>
          </div>

          <aside className="card h-fit p-6">
            <h2 className="text-xs font-bold uppercase tracking-[0.2em] text-brand-green">
              Identitas Sekolah
            </h2>
            <dl className="mt-4 space-y-3 text-sm">
              {identity.map((row) => (
                <div key={row.label} className="grid grid-cols-[88px_1fr] gap-3">
                  <dt className="text-slate-500">{row.label}</dt>
                  <dd className="font-medium text-brand-navy">{row.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <div className="mt-14 grid gap-5 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title} className="card p-6">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-green-soft text-sm font-extrabold text-brand-green-dark">
                {value.title.charAt(0)}
              </span>
              <h3 className="mt-4 text-lg font-bold">{value.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                {value.body}
              </p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
