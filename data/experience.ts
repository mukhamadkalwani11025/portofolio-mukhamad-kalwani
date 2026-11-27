export type Experience = {
  role: string;
  org: string;
  period: string;
  type: "Magang" | "Organisasi";
  points: string[];
};

export const experiences: Experience[] = [
  {
    role: "Programmer (Magang)",
    org: "CV Mulyatama Abadi",
    period: "September 2025 – November 2025",
    type: "Magang",
    points: [
      "Menganalisis kebutuhan perusahaan terkait pengelolaan dan monitoring billboard.",
      "Merancang alur sistem (flowchart), database, dan antarmuka aplikasi (UI/UX).",
      "Mengembangkan aplikasi monitoring billboard berbasis web dengan fitur CRUD, dashboard, pencarian, dan filter data.",
      "Membuat fitur dokumentasi foto serta pengelolaan informasi billboard.",
      "Melakukan pengujian, evaluasi, dan perbaikan sistem (debugging).",
    ],
  },
  {
    role: "Ketua Lembaga Advokasi",
    org: "HIMASANTIKA, Program Studi Teknik Informatika",
    period: "Desember 2023 – Desember 2024",
    type: "Organisasi",
    points: [
      "Menampung aspirasi mahasiswa di tingkat program studi.",
      "Mengadakan pertemuan setiap 3 bulan sekali dengan koordinator mahasiswa (kosma) angkatan dan kepala program studi.",
    ],
  },
];