import type { IconType } from "react-icons";
import {
  SiPhp,
  SiLaravel,
  SiJavascript,
  SiNextdotjs,
  SiTailwindcss,
  SiMysql,
  SiPostgresql,
} from "react-icons/si";

type Tech = { name: string; icon: IconType; color?: string };

const techs: Tech[] = [
  { name: "PHP", icon: SiPhp, color: "#777BB4" },
  { name: "Laravel", icon: SiLaravel, color: "#FF2D20" },
  { name: "JavaScript", icon: SiJavascript, color: "#F7DF1E" },
  { name: "Next.js", icon: SiNextdotjs }, // tanpa warna: mengikuti tema
  { name: "Tailwind CSS", icon: SiTailwindcss, color: "#06B6D4" },
  { name: "MySQL", icon: SiMysql, color: "#4479A1" },
  { name: "PostgreSQL", icon: SiPostgresql, color: "#4169E1" },
];

function Group({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul
      aria-hidden={hidden}
      className={`flex shrink-0 items-center gap-4 pr-4 motion-reduce:shrink motion-reduce:flex-wrap motion-reduce:justify-center ${
        hidden ? "motion-reduce:hidden" : ""
      }`}
    >
      {techs.map(({ name, icon: Icon, color }) => (
        <li
          key={name}
          className="flex items-center gap-3 rounded-xl border border-line bg-card px-5 py-3 shadow-sm"
        >
          <Icon
            className="h-6 w-6"
            style={color ? { color } : undefined}
            aria-hidden="true"
          />
          <span className="whitespace-nowrap font-semibold">{name}</span>
        </li>
      ))}
    </ul>
  );
}

export default function TechMarquee() {
  return (
    <div className="mt-16">
      <p className="mb-5 text-center text-xs font-semibold uppercase tracking-widest text-muted">
        Teknologi yang saya gunakan
      </p>

      <div className="group overflow-hidden [mask-image:linear-gradient(to_right,transparent,black_10%,black_90%,transparent)]">
        <div className="flex w-max animate-marquee group-hover:[animation-play-state:paused] motion-reduce:w-full motion-reduce:animate-none">
          <Group />
          <Group hidden />
        </div>
      </div>
    </div>
  );
}