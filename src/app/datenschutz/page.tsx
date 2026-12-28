import type { Metadata } from "next";
import Link from "next/link";
import { profil } from "@/data/profil";
import { anschrift } from "@/lib/impressum";
import styles from "../textseite.module.css";

export const metadata: Metadata = {
  title: "Datenschutz",
  description: "Welche Daten beim Besuch dieser Seite anfallen.",
};

export default function Datenschutz() {
  return (
    <main className={styles.seite}>
      <Link href="/">{profil.name}</Link>
      <h1>Datenschutz</h1>
      <p>
        Diese Seite setzt keine Cookies, misst keine Besuche und zeigt keine Werbung. Es gibt kein
        Kontaktformular und keine Anmeldung.
      </p>

      <h2>Verantwortlich</h2>
      <p>
        {profil.name}, erreichbar per E-Mail an <a href={`mailto:${profil.email}`}>{profil.email}</a> oder über{" "}
        {profil.linkedin ? <a href={profil.linkedin}>LinkedIn</a> : <a href={profil.github}>GitHub</a>}.
        {anschrift() && (
          <>
            {" "}
            Die Anschrift steht im <Link href="/impressum">Impressum</Link>.
          </>
        )}
      </p>

      <h2>Aufruf der Seite</h2>
      <p>
        Die Seite liegt bei Vercel Inc. in den USA. Beim Aufruf verarbeitet Vercel technische Daten,
        zum Beispiel deine IP-Adresse, die Uhrzeit, die aufgerufene Seite und deinen Browser. Ohne sie
        lässt sich die Seite nicht ausliefern und nicht vor Angriffen schützen. Rechtsgrundlage ist das
        berechtigte Interesse an einer sicheren und funktionierenden Webseite (Art. 6 Abs. 1 lit. f DSGVO).
        Mehr dazu steht in der <a href="https://vercel.com/legal/privacy-policy">Datenschutzerklärung von Vercel</a>.
      </p>

      <h2>Demos</h2>
      <p>
        Die meisten Demos liegen bei GitHub Pages, einem Dienst von GitHub Inc. in den USA. Erst wenn du auf
        „Demo starten“ klickst, baut dein Browser eine Verbindung dorthin auf. GitHub erhält dann
        deine IP-Adresse und technische Daten. Was du in einer Demo machst, bleibt in deinem Browser. Mehr dazu steht in der{" "}
        <a href="https://docs.github.com/de/site-policy/privacy-policies/github-general-privacy-statement">
          Datenschutzerklärung von GitHub
        </a>
        .
      </p>
      <p>
        Die Demo von GLBES liegt dagegen auf einer eigenen Seite bei Vercel. Startest du sie, erhält Vercel deine
        IP-Adresse und technische Daten. Für aktuelle Vorhersagen fragt dein Browser beim Wetterdienst Open-Meteo in der
        Schweiz nach. Mehr dazu steht in der <a href="https://www.glbes.com/datenschutz/">Datenschutzerklärung von GLBES</a>.
      </p>

      <h2>E-Mails an mich</h2>
      <p>
        Schreibst du an {profil.email}, bekomme ich deine Adresse, deine Nachricht und alles, was du sonst mitschickst. Ich
        nutze das nur, um dir zu antworten (Art. 6 Abs. 1 lit. f DSGVO), und lösche die Mails, wenn dein Anliegen erledigt ist
        und ich sie nicht aus rechtlichen Gründen aufheben muss.
      </p>
      <p>
        Die Adresse ist eine Weiterleitung von ImprovMX Inc. in den USA. Wie der Dienst mit deiner Mail umgeht und worauf er
        sich bei Daten in den USA stützt, steht in der{" "}
        <a href="https://www.glbes.com/datenschutz/">Datenschutzerklärung von GLBES</a>, dort gilt dieselbe Adresse.
      </p>

      <h2>Links</h2>
      <p>
        Links zu GitHub und LinkedIn sind einfache Links. Daten fließen erst, wenn du sie anklickst.
        Schriften und Grafiken kommen direkt von dieser Seite.
      </p>

      <h2>Deine Rechte</h2>
      <p>
        Du kannst Auskunft über deine Daten verlangen, sie berichtigen, löschen oder einschränken lassen
        und der Verarbeitung widersprechen. Außerdem kannst du dich bei einer
        Datenschutz-Aufsichtsbehörde beschweren.
      </p>
    </main>
  );
}
