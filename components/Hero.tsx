const tech = [
  "PHP",
  "Laravel",
  "JavaScript",
  "Next.js",
  "Tailwind CSS",
  "MySQL",
  "PostgreSQL",
];

const highlights = [
  {
    value: "4",
    title: "Proyek aplikasi web",
    note: "Kasir, Billboard, TaskFlow, SPK Pupuk",
  },
  {
    value: "1",
    title: "Pengalaman magang",
    note: "CV Mulyatama Abadi, 2025",
  },
  {
    value: "1",
    title: "Sertifikasi BNSP",
    note: "Junior Web Developer",
  },
];

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-accent-soft),transparent)] pb-20 pt-32 lg:pt-40"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Kolom kiri: teks */}
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-sm font-medium text-muted">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Terbuka untuk magang
          </span>

          <p className="mt-6 text-lg text-muted">Halo, saya</p>
          <h1 className="mt-1 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            Mukhamad Kalwani
          </h1>
          <p className="mt-3 text-xl font-semibold text-accent">
            Web Developer
          </p>

          <p className="mt-5 max-w-xl text-lg leading-relaxed text-muted">
            Fresh graduate Teknik Informatika yang membangun aplikasi web dari
            rancangan database hingga rilis.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href="#proyek"
              className="rounded-lg bg-accent px-6 py-3 font-semibold text-on-accent transition hover:bg-accent-dark"
            >
              Lihat Proyek
            </a>
            <a
              href="#kontak"
              className="rounded-lg border border-line px-6 py-3 font-semibold transition hover:bg-surface"
            >
              Hubungi Saya
            </a>
          </div>

          <ul className="mt-8 flex flex-wrap gap-2">
            {tech.map((t) => (
              <li
                key={t}
                className="rounded-md bg-surface px-3 py-1 text-sm font-medium text-muted"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom kanan: kartu sekilas */}
        <aside className="rounded-2xl border border-line bg-card p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Sekilas
          </p>
          <ul className="mt-4 divide-y divide-line">
            {highlights.map((h) => (
              <li key={h.title} className="flex items-center gap-4 py-4">
                <span className="w-12 text-4xl font-bold text-accent">
                  {h.value}
                </span>
                <div>
                  <p className="font-semibold">{h.title}</p>
                  <p className="text-sm text-muted">{h.note}</p>
                </div>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}