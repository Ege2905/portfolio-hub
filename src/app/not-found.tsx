import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "Seite nicht gefunden" };

export default function NichtGefunden() {
  return (
    <main style={{ display: "grid", alignContent: "center", gap: "1.5rem", minHeight: "100svh", padding: "var(--rand)" }}>
      <h1 style={{ fontSize: "clamp(2.5rem, 7vw, 6rem)", lineHeight: 1 }}>Diese Seite gibt es nicht</h1>
      <p>
        Alle Projekte findest du auf der <Link href="/">Startseite</Link>.
      </p>
    </main>
  );
}
