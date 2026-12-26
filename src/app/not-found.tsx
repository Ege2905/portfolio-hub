import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NichtGefunden() {
  return (
    <main style={{ display: "grid", gap: "1rem", padding: "var(--rand)" }}>
      <h1>Diese Seite gibt es nicht</h1>
      <p>
        Alle Projekte findest du auf der <Link href="/">Startseite</Link>.
      </p>
    </main>
  );
}
