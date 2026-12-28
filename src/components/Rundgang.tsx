"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { starteBuehne, type Buehne } from "@/buehne/buehne";
import type { profil as Profil } from "@/data/profil";
import type { Projekt } from "@/data/projekte";
import { hatSeite, imRundgang, statusText, titelMitTrennung } from "@/lib/projekte";
import { Namenszug } from "./Namenszug";
import styles from "./Rundgang.module.css";

type Props = { profil: typeof Profil; projekte: Projekt[]; mitImpressum: boolean };

/** Die Startseite: Jeder Abschnitt gehört zu einer Figur, beim Scrollen verwandeln sie sich. */
export function Rundgang({ profil, projekte, mitImpressum }: Props) {
  const leinwand = useRef<HTMLCanvasElement>(null);
  const inhalt = useRef<HTMLElement>(null);
  const buehne = useRef<Buehne | null>(null);
  const [aktiv, setAktiv] = useState(0);
  const [gewaehlt, setGewaehlt] = useState<string | null>(null);
  const stationen = imRundgang(projekte);

  useEffect(() => {
    if (!leinwand.current || !inhalt.current) return;
    buehne.current = starteBuehne({
      leinwand: leinwand.current,
      abschnitte: Array.from(inhalt.current.children) as HTMLElement[],
      szenen: [
        { figur: "knoten", x: 0 },
        ...imRundgang(projekte).map((p, i) => ({ figur: p.figur, x: i % 2 ? -1.5 : 1.45 })),
        { figur: "galaxie", x: 0 },
      ],
      beiWechsel: setAktiv,
    });
    return () => buehne.current?.beende();
  }, [projekte]);

  const zeige = (projekt: Projekt | null) => {
    setGewaehlt(projekt?.slug ?? null);
    buehne.current?.zeige(projekt?.figur ?? null);
  };

  return (
    <>
      <canvas ref={leinwand} className={styles.leinwand} aria-hidden="true" />
      <div className={styles.schleier} />

      <nav className={styles.leiste} aria-label="Hauptmenü">
        <a href="#start">{profil.name}</a>
        <span>
          <a href="#projekte">Alle Projekte</a>
          <a href={profil.github} className={styles.nurBreit}>GitHub</a>
          {profil.linkedin && <a href={profil.linkedin}>LinkedIn</a>}
        </span>
      </nav>

      <nav className={styles.stationen} aria-label="Stationen">
        {stationen.map((p, i) => (
          <a key={p.slug} href={`#${p.slug}`} aria-current={aktiv === i + 1 ? "true" : undefined}>
            <span>{p.name}</span>
          </a>
        ))}
      </nav>

      <main ref={inhalt} className={styles.inhalt}>
        <section id="start" className={styles.start}>
          <div className={styles.fest}>
            <Namenszug name={profil.name} />
            <div className={styles.unten}>
              <p>Simulationen, Algorithmen und Werkzeuge zum Ausprobieren im Browser.</p>
              <p>Zieh an der Figur oder klick hinein. Beim Scrollen verwandelt sie sich.</p>
            </div>
          </div>
        </section>

        {stationen.map((p, i) => (
          <section key={p.slug} id={p.slug} className={i % 2 ? styles.rechts : undefined}>
            <div className={styles.fest}>
              <div className={styles.text}>
                <h2>{titelMitTrennung(p)}</h2>
                <p>{p.kurz}</p>
                <p className={styles.leise}>
                  {p.technik.join(", ")}. {statusText[p.status]}.
                </p>
                {hatSeite(p) && (
                  <p>
                    <Link href={`/projekte/${p.slug}`}>Projekt öffnen</Link>
                  </p>
                )}
              </div>
            </div>
          </section>
        ))}

        <section id="projekte" className={styles.uebersicht}>
          <div>
            <h2>Alle Projekte</h2>
            <ul onPointerLeave={(e) => e.pointerType === "mouse" && zeige(null)}>
              {projekte.map((p) => {
                const ereignisse = {
                  onPointerEnter: (e: React.PointerEvent) => {
                    if (e.pointerType === "mouse") zeige(p);
                  },
                  onFocus: () => zeige(p),
                };
                return (
                  <li key={p.slug} data-gewaehlt={gewaehlt === p.slug || undefined}>
                    {hatSeite(p) ? (
                      <Link href={`/projekte/${p.slug}`} {...ereignisse}>
                        {p.name}
                      </Link>
                    ) : (
                      <button type="button" onClick={() => zeige(p)} {...ereignisse}>
                        {p.name}
                      </button>
                    )}
                    <span className={styles.leise}>{statusText[p.status]}</span>
                  </li>
                );
              })}
            </ul>
            <p className={styles.fuss}>
              {profil.linkedin && <a href={profil.linkedin}>Kontakt über LinkedIn</a>}
              <a href={profil.github}>GitHub</a>
              {mitImpressum && <Link href="/impressum">Impressum</Link>}
              <Link href="/datenschutz">Datenschutz</Link>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
