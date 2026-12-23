import { useState, type FormEvent } from "react";
import PageHero from "../components/sections/PageHero";
import { site } from "../data/site";

const contactCards = [
  { title: "Alamat", body: site.address },
  { title: "Telepon / WhatsApp", body: site.phone },
  { title: "Email", body: site.email },
  { title: "Jam Operasional", body: site.hours },
];

const topics = ["PPDB", "Karier", "Kerja Sama", "Lainnya"];

export default function Kontak() {
  const [form, setForm] = useState({ name: "", topic: topics[0], message: "" });

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const text = `Halo Nuruzzaman, saya ${form.name}. Topik: ${form.topic}. ${form.message}`;
    window.open(
      `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(text)}`,
      "_blank",
      "noopener,noreferrer",
    );
  };

  return (
    <>
      <PageHero
        eyebrow="Kontak"
        title="Hubungi Nuruzzaman"
        description="Untuk informasi PPDB, karier, atau kerja sama, silakan hubungi kami. Data kontak masih placeholder."
      />

      <section className="container-page py-14">
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr]">
          <div>
            <div className="grid gap-4 sm:grid-cols-2">
              {contactCards.map((card) => (
                <div key={card.title} className="card p-5">
                  <h2 className="text-xs font-bold uppercase tracking-[0.18em] text-brand-green">
                    {card.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    {card.body}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl border border-slate-200">
              <iframe
                title="Lokasi Nuruzzaman di Google Maps"
                src="https://www.google.com/maps?q=Nuruzzaman%20Islamic%20Boarding%20School&output=embed"
                width="100%"
                height="260"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block"
              />
            </div>
          </div>

          <div className="card h-fit p-6 sm:p-8">
            <h2 className="text-xl font-extrabold">Kirim pesan</h2>
            <p className="mt-2 text-sm text-slate-600">
              Pesan akan diteruskan ke WhatsApp admin sekolah.
            </p>

            <form onSubmit={onSubmit} className="mt-6 space-y-4">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                  Nama
                </label>
                <input
                  id="name"
                  required
                  value={form.name}
                  onChange={(event) => setForm({ ...form, name: event.target.value })}
                  className="input"
                  placeholder="Nama lengkap"
                />
              </div>

              <div>
                <label htmlFor="topic" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                  Topik
                </label>
                <select
                  id="topic"
                  value={form.topic}
                  onChange={(event) => setForm({ ...form, topic: event.target.value })}
                  className="input"
                >
                  {topics.map((topic) => (
                    <option key={topic} value={topic}>
                      {topic}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="message" className="mb-1.5 block text-sm font-semibold text-brand-navy">
                  Pesan
                </label>
                <textarea
                  id="message"
                  required
                  rows={5}
                  value={form.message}
                  onChange={(event) => setForm({ ...form, message: event.target.value })}
                  className="input resize-y"
                  placeholder="Tulis pertanyaan atau kebutuhanmu…"
                />
              </div>

              <button type="submit" className="btn-primary w-full">
                Kirim via WhatsApp
              </button>
            </form>
          </div>
        </div>
      </section>
    </>
  );
}
