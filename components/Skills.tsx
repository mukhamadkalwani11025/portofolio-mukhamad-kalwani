import SectionHeading from "./SectionHeading";
import { skillGroups, softSkills } from "@/data/skills";

export default function Skills() {
  return (
    <section id="skill" className="scroll-mt-24 bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        <SectionHeading
          label="Skill"
          title="Teknologi yang saya gunakan"
          description="Dikelompokkan menurut perannya dalam membangun aplikasi web."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl border border-line bg-white p-6"
            >
              <h3 className="text-lg font-bold">{group.title}</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="rounded-md bg-accent-soft px-3 py-1.5 text-sm font-medium text-accent"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl border border-line bg-surface p-6">
          <h3 className="text-lg font-bold">Soft skill</h3>
          <ul className="mt-4 flex flex-wrap gap-2">
            {softSkills.map((item) => (
              <li
                key={item}
                className="rounded-md bg-white px-3 py-1.5 text-sm font-medium text-muted ring-1 ring-line"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}