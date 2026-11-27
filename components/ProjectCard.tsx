import Image from "next/image";
import type { Project } from "@/data/projects";

export default function ProjectCard({ project }: { project: Project }) {
  const { title, summary, tags, image, demo, github } = project;

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-line bg-card transition duration-300 hover:-translate-y-1 hover:shadow-lg">
      {/* Gambar 16:9 */}
      <div className="relative aspect-video overflow-hidden bg-surface">
        {image ? (
          <Image
            src={image}
            alt={`Tampilan ${title}`}
            fill
            sizes="(max-width: 768px) 100vw, 50vw"
            className="object-cover object-top transition duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full items-center justify-center bg-accent-soft text-5xl font-bold text-accent">
            {title.charAt(0)}
          </div>
        )}
        {demo && (
          <span className="absolute left-3 top-3 rounded-full bg-card/90 px-3 py-1 text-xs font-semibold text-accent shadow-sm">
            Demo tersedia
          </span>
        )}
      </div>

      {/* Isi kartu */}
      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl font-bold">{title}</h3>
        <p className="mt-2 leading-relaxed text-muted">{summary}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {tags.map((tag) => (
            <li
              key={tag}
              className="rounded-md bg-surface px-3 py-1 text-sm font-medium text-muted"
            >
              {tag}
            </li>
          ))}
        </ul>

        <div className="mt-auto flex flex-wrap gap-3 pt-6">
          {demo && (
            <a
              href={demo}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-accent px-4 py-2 text-sm font-semibold text-on-accent transition hover:bg-accent-dark"
            >
              Lihat Demo
            </a>
          )}
          {github && (
            <a
              href={github}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg border border-line px-4 py-2 text-sm font-semibold transition hover:bg-surface"
            >
              GitHub
            </a>
          )}
          {!demo && !github && (
            <span className="text-sm text-muted">Tautan menyusul</span>
          )}
        </div>
      </div>
    </article>
  );
}