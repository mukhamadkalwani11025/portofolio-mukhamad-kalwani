import Image from "next/image";
import SectionHeading from "./SectionHeading";
import { certificates } from "@/data/certificates";

export default function Certificates() {
  return (
    <section id="sertifikat" className="scroll-mt-24 bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Sertifikat"
          title="Sertifikasi dan pelatihan"
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {certificates.map((cert) => (
            <article
              key={cert.title}
              className="flex flex-col overflow-hidden rounded-2xl border border-line bg-white"
            >
              {cert.image && (
                <div className="relative aspect-[4/3] bg-surface">
                  <Image
                    src={cert.image}
                    alt={`Sertifikat ${cert.title}`}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-contain p-3"
                  />
                </div>
              )}

              <div className="p-6">
                <span className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                  {cert.type}
                </span>
                <h3 className="mt-3 text-lg font-bold">{cert.title}</h3>
                <p className="mt-1 text-muted">{cert.issuer}</p>
                <p className="mt-1 text-sm text-muted">{cert.date}</p>
                {cert.note && (
                  <p className="mt-3 text-sm font-medium">{cert.note}</p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}