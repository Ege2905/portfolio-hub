import type { Metadata, Viewport } from "next";
import { Bodoni_Moda, Hanken_Grotesk } from "next/font/google";
import { profil } from "@/data/profil";
import "./globals.css";

// next/font lädt die Schriften beim Bauen herunter. Besucher rufen nichts bei Google ab.
const titel = Bodoni_Moda({ variable: "--schrift-titel", subsets: ["latin"], axes: ["opsz"] });
const text = Hanken_Grotesk({ variable: "--schrift-text", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${profil.name}: Projekte`, template: `%s | ${profil.name}` },
  description: `Softwareprojekte von ${profil.name}, mit Quellcode und Demos zum Ausprobieren.`,
};

export const viewport: Viewport = { themeColor: "#07080d", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${titel.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
