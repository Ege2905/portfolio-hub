import type { Metadata } from "next";
import { Bricolage_Grotesque, Figtree } from "next/font/google";
import { profil } from "@/data/profil";
import "./globals.css";

// next/font lädt die Schriften beim Bauen herunter. Besucher rufen nichts bei Google ab.
const titel = Bricolage_Grotesque({ variable: "--schrift-titel", subsets: ["latin"] });
const text = Figtree({ variable: "--schrift-text", subsets: ["latin"] });

export const metadata: Metadata = {
  title: { default: `${profil.name}: Projekte`, template: `%s | ${profil.name}` },
  description: `Softwareprojekte von ${profil.name}, mit Quellcode und Demos zum Ausprobieren.`,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="de" className={`${titel.variable} ${text.variable}`}>
      <body>{children}</body>
    </html>
  );
}
