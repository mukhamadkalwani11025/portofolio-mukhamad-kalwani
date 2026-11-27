"use client";

import { useEffect, useState } from "react";
import ThemeToggle from "./ThemeToggle";

const links = [
  { href: "#beranda", label: "Beranda" },
  { href: "#tentang", label: "Tentang" },
  { href: "#proyek", label: "Proyek" },
  { href: "#pengalaman", label: "Pengalaman" },
  { href: "#kontak", label: "Kontak" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-line bg-bg/80 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <a href="#beranda" className="text-lg font-bold tracking-tight">
          Kalwani<span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const id = l.href.slice(1);
            return (
              <li key={l.href}>
                <a
                  href={l.href}
                  className={`rounded-md px-3 py-2 text-sm font-medium transition ${
                    active === id
                      ? "bg-accent-soft text-accent"
                      : "text-muted hover:text-ink"
                  }`}
                >
                  {l.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-3">
          <ThemeToggle />
          <a
            href="/cv/CV_Mukhamad_Kalwani.pdf"
            download
            className="hidden rounded-lg border border-line px-4 py-2 text-sm font-semibold transition hover:bg-surface md:inline-block"
          >
            Unduh CV
          </a>
          <button
            type="button"
            className="rounded-md p-2 text-xl md:hidden"
            onClick={() => setOpen(!open)}
            aria-label={open ? "Tutup menu" : "Buka menu"}
            aria-expanded={open}
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul className="border-t border-line bg-bg px-6 py-3 md:hidden">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                onClick={() => setOpen(false)}
                className="block rounded-md px-3 py-3 font-medium text-ink hover:bg-surface"
              >
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href="/cv/CV_Mukhamad_Kalwani.pdf"
              download
              className="mt-2 block rounded-lg bg-accent px-3 py-3 text-center font-semibold text-on-accent"
            >
              Unduh CV
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}