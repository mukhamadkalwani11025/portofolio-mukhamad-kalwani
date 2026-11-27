import { profile } from "@/data/profile";

export default function Contact() {
  return (
    <section id="kontak" className="scroll-mt-24 bg-bg py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="rounded-3xl bg-accent px-6 py-14 text-center text-on-accent sm:px-12">
          <p className="text-xs font-semibold uppercase tracking-widest text-on-accent/80">
            Kontak
          </p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight sm:text-4xl">
            Mari terhubung
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-on-accent/90">
            Saya terbuka untuk magang sebagai web developer atau staff IT.
            Silakan hubungi saya lewat email atau LinkedIn.
          </p>

          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="rounded-lg bg-on-accent px-6 py-3 font-semibold text-accent transition hover:opacity-90"
            >
              Kirim Email
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-on-accent/40 px-6 py-3 font-semibold transition hover:bg-on-accent/10"
            >
              LinkedIn
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-on-accent/40 px-6 py-3 font-semibold transition hover:bg-on-accent/10"
            >
              GitHub
            </a>
          </div>

          <p className="mt-6 text-sm text-on-accent/90">{profile.email}</p>
        </div>
      </div>
    </section>
  );
}