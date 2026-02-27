import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Arfin & Dhea — Kisah Cinta Kami",
  description: "Sebuah kisah yang dimulai pada 10 Oktober 2022.",
  openGraph: {
    title: "Arfin & Dhea — Kisah Cinta Kami",
    description: "Sebuah kisah yang dimulai pada 10 Oktober 2022.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="id" className="scroll-smooth">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
