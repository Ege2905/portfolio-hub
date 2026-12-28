"use client";

import { useState } from "react";
import styles from "./Demo.module.css";

/** Lädt die Demo erst auf Klick, damit die Projektseite schnell bleibt. */
export function Demo({ name, url }: { name: string; url: string }) {
  const [laeuft, setLaeuft] = useState(false);

  return (
    <section className={styles.demo} aria-label={`Demo: ${name}`}>
      {laeuft ? (
        <iframe
          src={url}
          title={`Demo: ${name}`}
          className={styles.rahmen}
          sandbox="allow-scripts allow-same-origin allow-pointer-lock allow-popups allow-popups-to-escape-sandbox"
          allow="fullscreen; clipboard-write"
        />
      ) : (
        <div className={styles.start}>
          <button type="button" onClick={() => setLaeuft(true)}>
            Demo starten
          </button>
        </div>
      )}
      <a href={url}>Demo in voller Größe öffnen</a>
    </section>
  );
}
