export type Project = {
  title: string;
  summary: string;
  tags: string[];
  image?: string;
  demo?: string;
  github?: string;
};

export const projects: Project[] = [
  {
    title: "Sistem Kasir (POS)",
    summary:
      "Aplikasi kasir untuk transaksi penjualan, manajemen produk dan stok, serta laporan, dengan akses terpisah untuk admin dan kasir.",
    tags: ["Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
    // image: "/images/projects/kasir.png",
    demo: "https://kasir-app-nine-tau.vercel.app",
    github: undefined, // isi jika repositori dibuka
  },
  {
    title: "Sistem Maintenance Billboard",
    summary:
      "Aplikasi monitoring billboard untuk mengelola data, jadwal, dan laporan perawatan, dikembangkan saat magang di CV Mulyatama Abadi.",
    tags: ["Laravel", "PHP", "Boostrap", "MySQL"],
    // image: "/images/projects/billboard.png",
    github: "https://github.com/mukhamadkalwani11025/maintenance_billboard",
  },
  {
    title: "TaskFlow",
    summary:
      "Aplikasi manajemen pekerjaan untuk mengelola workspace, project, dan task lengkap dengan prioritas, deadline, komentar, dan notifikasi.",
    tags: ["Laravel", "PHP", "Tailwind CSS", "MySQL"],
    // image: "/images/projects/taskflow.png",
    github: "https://github.com/mukhamadkalwani11025/taskflow",
  },
  {
    title: "SPK Pemilihan Pupuk Padi",
    summary:
      "Sistem pendukung keputusan dengan metode SAW yang merekomendasikan pupuk berdasarkan umur tanaman dan jenis tanah (proyek skripsi).",
    tags: ["Laravel", "PHP", "Boostrap", "MySQL"],
    // image: "/images/projects/spk-pupuk.png",
    github: "https://github.com/mukhamadkalwani11025/spk-pupuk",
  },
];