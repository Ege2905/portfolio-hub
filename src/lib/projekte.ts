import { projekte, type Projekt, type Status } from "@/data/projekte";

export const statusText: Record<Status, string> = {
  fertig: "Fertig",
  "in-arbeit": "In Arbeit",
  geplant: "Geplant",
};

/** Setzt unsichtbare Trennstellen, damit lange Namen auf dem Handy umbrechen können. */
export function titelMitTrennung(projekt: Pick<Projekt, "name" | "trennung">): string {
  return (projekt.trennung ?? projekt.name).replaceAll("|", "\u00ad");
}

export function imRundgang(liste: Projekt[] = projekte): Projekt[] {
  return liste.filter((projekt) => projekt.rundgang);
}

/** Geplante Projekte haben noch nichts zu zeigen und deshalb keine eigene Seite. */
export function hatSeite(projekt: Projekt): boolean {
  return projekt.status !== "geplant";
}

export function projekteMitSeite(liste: Projekt[] = projekte): Projekt[] {
  return liste.filter(hatSeite);
}

export function findeProjekt(slug: string, liste: Projekt[] = projekte): Projekt | undefined {
  return projekteMitSeite(liste).find((projekt) => projekt.slug === slug);
}
