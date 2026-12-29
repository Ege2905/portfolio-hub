import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { profil } from "@/data/profil";
import { anschrift } from "@/lib/impressum";
import styles from "../textseite.module.css";

export const metadata: Metadata = {
  title: "Impressum",
  description: "Wer für diese Seite verantwortlich ist.",
  // Die Anschrift soll nicht in Suchmaschinen landen.
  robots: { index: false, noarchive: true },
};

export default function Impressum() {
  const zeilen = anschrift();
  if (!zeilen) notFound(); // Lieber keine Seite als ein unvollständiges Impressum.

  return (
    <main className={styles.seite}>
      <Link href="/">{profil.name}</Link>
      <h1>Impressum</h1>
      <p>
        Angaben nach § 5 DDG und § 18 Abs. 1 MStV. Dieses Impressum gilt auch für das{" "}
        <a href="https://ege2905.github.io/energie-dashboard/">Energie-Dashboard</a>.
      </p>

      <h2>Anbieter</h2>
      <address>
        {[profil.name, ...zeilen].map((zeile) => (
          <div key={zeile}>{zeile}</div>
        ))}
      </address>

      <h2>Kontakt</h2>
      <p>
        E-Mail: <a href={`mailto:${profil.email}`}>{profil.email}</a>
      </p>

      <p>
        Was mit deinen Daten passiert, steht im <Link href="/datenschutz">Datenschutz</Link>.
      </p>
    </main>
  );
}
