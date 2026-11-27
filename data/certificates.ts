export type Certificate = {
  title: string;
  issuer: string;
  date: string;
  type: string;
  note?: string;
  image?: string;
};

export const certificates: Certificate[] = [
  {
    title: "Sertifikasi BNSP: Junior Web Developer",
    issuer: "Lembaga Sertifikasi Profesi Telematika Indonesia",
    date: "20 April 2026",
    type: "Sertifikasi kompetensi",
    note: "Pemrogram Web Junior, berlaku 3 tahun",
    // image: "/images/certificates/bnsp.jpg",
  },
  {
    title: "STEM Robotic Education Workshop 4.0",
    issuer: "Edurobotika",
    date: "29 – 31 Juli 2024",
    type: "Workshop",
    // image: "/images/certificates/robotik.jpg",
  },
];