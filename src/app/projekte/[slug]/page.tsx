import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Demo } from "@/components/Demo";
import { Einzelfigur } from "@/components/Einzelfigur";
import { profil } from "@/data/profil";
import { anschrift } from "@/lib/impressum";
import { findeProjekt, projekteMitSeite, titelMitTrennung } from "@/lib/projekte";
import styles from "./page.module.css";

type Props = { params: Promise<{ slug: string }> };

// Nur Projekte aus der Datendatei haben eine Seite, alles andere ergibt 404.
export const dynamicParams = false;

export function generateStaticParams() {
  return projekteMitSeite().map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const projekt = findeProjekt((await params).slug);
  return projekt ? { title: projekt.name, description: projekt.kurz } : {};
}

export default async function Projektseite({ params }: Props) {
  const projekt = findeProjekt((await params).slug);
  if (!projekt) notFound();

  return (
    <>
      <Einzelfigur figur={projekt.figur} className={styles.leinwand} />
      <header className={styles.kopf}>
        <Link href="/#projekte">{profil.name}</Link>
        <div>
          <h1>{titelMitTrennung(projekt)}</h1>
          <p>{projekt.kurz}</p>
        </div>
      </header>
      <main className={styles.inhalt}>
        {projekt.demoUrl && <Demo name={projekt.name} url={projekt.demoUrl} />}
        <div className={styles.spalten}>
          <div className={styles.text}>
            {projekt.beschreibung.map((absatz) => (
              <p key={absatz}>{absatz}</p>
            ))}
          </div>
          <dl className={styles.fakten}>
            <dt>Technik</dt>
            <dd>{projekt.technik.join(", ")}</dd>
            {projekt.repoUrl && (
              <>
                <dt>Quellcode</dt>
                <dd>
                  <a href={projekt.repoUrl}>Auf GitHub ansehen</a>
                </dd>
              </>
            )}
          </dl>
        </div>
        <p className={styles.fuss}>
          {anschrift() && <Link href="/impressum">Impressum</Link>}
          <Link href="/datenschutz">Datenschutz</Link>
        </p>
      </main>
    </>
  );
}
