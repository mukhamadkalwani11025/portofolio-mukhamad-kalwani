import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata: Metadata = {
  title: "Mukhamad Kalwani | Web Developer",
  description:
    "Portofolio Mukhamad Kalwani, fresh graduate Teknik Informatika yang berfokus pada web development.",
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