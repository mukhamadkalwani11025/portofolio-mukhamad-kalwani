import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "http://localhost:3000");

const title = "Mukhamad Kalwani | Web Developer";
const description =
  "Portofolio Mukhamad Kalwani, fresh graduate Teknik Informatika yang membangun aplikasi web dengan Laravel dan Next.js. Terbuka untuk magang web developer atau staff IT.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  authors: [{ name: "Mukhamad Kalwani" }],
  openGraph: {
    title,
    description,
    url: "/",
    siteName: "Portofolio Mukhamad Kalwani",
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body
        className={`${inter.variable} bg-white font-sans text-ink antialiased`}
      >
        {children}
      </body>
    </html>
  );
}