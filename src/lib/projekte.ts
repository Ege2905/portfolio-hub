import { projekte, type Projekt } from "@/data/projekte";

/** Geplante Projekte haben noch nichts zu zeigen und deshalb keine eigene Seite. */
export function hatSeite(projekt: Projekt): boolean {
  return projekt.status !== "geplant";
}

export function projekteMitSeite(liste: Projekt[] = projekte): Projekt[] {
  return liste.filter(hatSeite);
}

export function geplanteProjekte(liste: Projekt[] = projekte): Projekt[] {
  return liste.filter((projekt) => !hatSeite(projekt));
}

export function findeProjekt(slug: string, liste: Projekt[] = projekte): Projekt | undefined {
  return projekteMitSeite(liste).find((projekt) => projekt.slug === slug);
}
