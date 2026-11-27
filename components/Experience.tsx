import SectionHeading from "./SectionHeading";
import { experiences } from "@/data/experience";

export default function Experience() {
  return (
    <section id="pengalaman" className="scroll-mt-24 bg-surface py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Pengalaman"
          title="Magang dan organisasi"
          description="Pengalaman yang membentuk cara saya bekerja dalam tim dan menyelesaikan kebutuhan nyata."
        />

        <ol className="relative mt-12 space-y-10 border-l border-line pl-8">
          {experiences.map((exp) => (
            <li key={`${exp.org}-${exp.period}`} className="relative">
              <span
                aria-hidden="true"
                className="absolute -left-[41px] top-7 h-4 w-4 rounded-full border-4 border-surface bg-accent"
              />

              <div className="rounded-2xl border border-line bg-white p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="rounded-md bg-accent-soft px-2.5 py-1 text-xs font-semibold text-accent">
                      {exp.type}
                    </span>
                    <h3 className="mt-3 text-xl font-bold">{exp.role}</h3>
                    <p className="text-muted">{exp.org}</p>
                  </div>
                  <p className="text-sm font-medium text-muted">
                    {exp.period}
                  </p>
                </div>

                <ul className="mt-4 list-disc space-y-2 pl-5 leading-relaxed text-muted marker:text-accent">
                  {exp.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}