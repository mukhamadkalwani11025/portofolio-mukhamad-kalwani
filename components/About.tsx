import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { profile } from "@/data/profile";

export default function About() {
  return (
    <section id="tentang" className="scroll-mt-24 bg-surface py-24">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[300px_1fr] lg:grid-cols-[340px_1fr] lg:gap-16">
        {/* Foto */}
        <div className="relative mx-auto w-56 sm:w-64 md:w-full">
          <div
            aria-hidden="true"
            className="absolute -bottom-3 -right-3 h-full w-full rounded-3xl bg-accent-soft"
          />
          <div className="relative aspect-[4/5] overflow-hidden rounded-3xl border border-line bg-card shadow-sm">
            <Image
              src="/images/profile.jpg"
              alt={`Foto ${profile.name}`}
              fill
              sizes="(max-width: 768px) 256px, 340px"
              className="object-cover object-top"
            />
          </div>
        </div>

        {/* Teks */}
        <div>
          <SectionHeading label="Tentang" title="Sedikit tentang saya" />

          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted">
            <p>
             Lulusan S1 Teknik Informatika (2026) dengan fokus pada web development, mencakup pengembangan 
            frontend  dan  backend  serta  pengelolaan  basis  data.  Terbiasa  bekerja  dengan  JavaScript, PHP, dan 
            framework  modern,  serta  aktif  mendalami  kecerdasan  buatan.  Memiliki  rasa  ingin  tahu  yang  tinggi 
            terhadap perkembangan teknologi dan mencari posisi Junior Web Developer / Staff IT.
            </p>
            <p>
              Pengalaman magang sebagai tim programmer melatih saya menganalisis
              kebutuhan, merancang database dan antarmuka, hingga menguji dan
              memperbaiki sistem. Saya siap berkontribusi dan terus belajar
              sebagai web developer.
            </p>
          </div>

          <dl className="mt-8 grid gap-6 sm:grid-cols-2">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                Pendidikan
              </dt>
              <dd className="mt-1 font-semibold">S1 Teknik Informatika</dd>
              <dd className="text-sm text-muted">
                Universitas Muhammadiyah Cirebon, 2022 – 2026
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-widest text-muted">
                Fokus
              </dt>
              <dd className="mt-1 font-semibold">Web Development</dd>
              <dd className="text-sm text-muted">
                Frontend, backend, dan database
              </dd>
            </div>
          </dl>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line bg-bg px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              GitHub
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line bg-bg px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg border border-line bg-bg px-4 py-2 text-sm font-semibold transition hover:border-accent hover:text-accent"
            >
              Email
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}