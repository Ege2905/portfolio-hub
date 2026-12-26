import Link from "next/link";
import { Namenszug } from "@/components/Namenszug";
import { profil } from "@/data/profil";
import { geplanteProjekte, projekteMitSeite } from "@/lib/projekte";
import styles from "./page.module.css";

export default function Startseite() {
  return (
    <>
      <header className={styles.kopf}>
        <Namenszug name={profil.name} />
        <div className={styles.vorstellung}>
          <p>Ich baue Software, die man direkt im Browser ausprobieren kann.</p>
          <a href={profil.github}>GitHub-Profil</a>
        </div>
      </header>

      <main className={styles.inhalt}>
        <section aria-labelledby="projekte">
          <h2 id="projekte" className={styles.titel}>
            Projekte
          </h2>
          <ul className={styles.liste}>
            {projekteMitSeite().map((projekt) => (
              <li key={projekt.slug} className={styles.projekt}>
                <h3>
                  <Link href={`/projekte/${projekt.slug}`}>{projekt.name}</Link>
                </h3>
                <div>
                  <p>{projekt.kurz}</p>
                  <p className={styles.leise}>
                    {projekt.technik.join(", ")}
                    {projekt.status === "in-arbeit" && " (in Arbeit)"}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        <section aria-labelledby="geplant">
          <h2 id="geplant" className={styles.titelKlein}>
            Als Nächstes
          </h2>
          <ul className={styles.geplant}>
            {geplanteProjekte().map((projekt) => (
              <li key={projekt.slug}>
                <strong>{projekt.name}</strong>
                <p className={styles.leise}>{projekt.kurz}</p>
              </li>
            ))}
          </ul>
        </section>
      </main>
    </>
  );
}
