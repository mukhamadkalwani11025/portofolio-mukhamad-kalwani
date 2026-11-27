import { profile } from "@/data/profile";

export default function Footer() {
  return (
    <footer className="border-t border-line bg-white">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-6 py-8 text-sm text-muted sm:flex-row">
        <p>
          © {new Date().getFullYear()} {profile.name}. Dibuat dengan Next.js dan
          Tailwind CSS.
        </p>
        <a href="#beranda" className="font-medium hover:text-accent">
          Kembali ke atas ↑
        </a>
      </div>
    </footer>
  );
}