/** Rechenregeln der Bühne ohne Browser, damit sie testbar sind. */

export type Kasten = { oben: number; hoehe: number };

/**
 * Übersetzt die Scrollposition in eine Szenenzahl. 2,0 heißt: Szene 2 steht still.
 * 2,5 heißt: halb auf dem Weg zu Szene 3. Der Wechsel passiert, während die Szene
 * ihren letzten Bildschirm durchläuft.
 */
export function szeneBei(y: number, fenster: number, kaesten: Kasten[]): number {
  let i = kaesten.length - 1;
  while (i > 0 && y < kaesten[i].oben) i--;
  if (i <= 0 && kaesten.length < 2) return 0;
  if (i === kaesten.length - 1) return i;
  const rest = kaesten[i].oben + kaesten[i].hoehe - y;
  return i + Math.min(1, Math.max(0, 1 - rest / fenster));
}

/** Annäherung an ein Ziel, unabhängig davon, wie viele Bilder pro Sekunde laufen. */
export function annaehern(ist: number, soll: number, tempo: number, dt: number): number {
  return ist + (soll - ist) * (1 - Math.exp(-tempo * dt));
}

/** Verwandlung von einer Figur in die nächste, gesteuert durch die Projektliste. */
export type Vorschau = { von: number; nach: number; m: number };

/** Eine laufende Verwandlung wird immer beendet, bei einem neuen Wunsch aber schneller. */
export function vorschauSchritt(v: Vorschau, wunsch: number, dt: number): Vorschau {
  if (v.von === v.nach) {
    return wunsch === v.von ? v : { von: v.von, nach: wunsch, m: 0 };
  }
  const m = v.m + dt * (wunsch === v.nach ? 1.1 : 3);
  return m >= 1 ? { von: v.nach, nach: v.nach, m: 0 } : { ...v, m };
}
