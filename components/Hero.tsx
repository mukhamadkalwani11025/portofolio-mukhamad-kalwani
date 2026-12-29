import Image from "next/image";
import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa6";
import { profile } from "@/data/profile";
import TechMarquee from "./TechMarquee";
import Typewriter from "./Typewriter";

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

const socials = [
  { label: "GitHub", href: profile.github, icon: FaGithub, external: true },
  {
    label: "LinkedIn",
    href: profile.linkedin,
    icon: FaLinkedinIn,
    external: true,
  },
  {
    label: "Email",
    href: `mailto:${profile.email}`,
    icon: FaEnvelope,
    external: false,
  },
];

// Jeda tiap elemen agar muncul berurutan
const delay = (ms: number) => ({ animationDelay: `${ms}ms` });

export default function Hero() {
  return (
    <section
      id="beranda"
      className="relative scroll-mt-24 overflow-hidden bg-[radial-gradient(60%_50%_at_50%_0%,var(--color-accent-soft),transparent)] pb-20 pt-32 lg:pt-40"
    >
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 lg:grid-cols-[1.3fr_1fr]">
        {/* Kolom kiri: teks */}
        <div>
          <span
            className="animate-fade-up inline-flex items-center gap-2 rounded-full border border-line bg-card px-3 py-1.5 text-sm font-medium text-muted motion-reduce:animate-none"
            style={delay(0)}
          >
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
            </span>
            Terbuka untuk magang
          </span>

          {/* Avatar kecil + sapaan yang diketik */}
          <div
            className="animate-fade-up mt-6 flex items-center gap-4 motion-reduce:animate-none"
            style={delay(80)}
          >
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border-2 border-accent bg-surface sm:h-20 sm:w-20">
              <Image
                src="/images/profile.jpg"
                alt={`Foto ${profile.name}`}
                fill
                priority
                sizes="80px"
                className="object-cover object-top"
              />
            </div>
            <p className="text-lg text-muted">
              <Typewriter text="Halo, saya" speed={50} delay={250} />
            </p>
          </div>

          {/* Nama yang diketik setelah sapaan selesai */}
          <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
            <Typewriter text={profile.name} speed={55} delay={800} keepCaret />
          </h1>

          <p
            className="animate-fade-up mt-3 text-xl font-semibold text-accent motion-reduce:animate-none"
            style={delay(900)}
          >
            Web Developer
          </p>

          <p
            className="animate-fade-up mt-5 max-w-xl text-lg leading-relaxed text-muted motion-reduce:animate-none"
            style={delay(1000)}
          >
            Fresh graduate Teknik Informatika yang membangun aplikasi web dari
            rancangan database hingga rilis.
          </p>

          <div
            className="animate-fade-up mt-8 flex flex-wrap gap-3 motion-reduce:animate-none"
            style={delay(1100)}
          >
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

          {/* Ikon sosial */}
          <ul
            className="animate-fade-up mt-6 flex gap-3 motion-reduce:animate-none"
            style={delay(1200)}
          >
            {socials.map(({ label, href, icon: Icon, external }) => (
              <li key={label}>
                <a
                  href={href}
                  aria-label={label}
                  title={label}
                  {...(external
                    ? { target: "_blank", rel: "noopener noreferrer" }
                    : {})}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-line bg-card text-muted transition hover:border-accent hover:text-accent"
                >
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Kolom kanan: kartu sekilas */}
        <aside
          className="animate-fade-up rounded-2xl border border-line bg-card p-6 shadow-sm motion-reduce:animate-none"
          style={delay(600)}
        >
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

      <TechMarquee />
    </section>
  );
}