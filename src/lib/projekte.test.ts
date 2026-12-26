import { describe, expect, it } from "vitest";
import { projekte, type Projekt } from "@/data/projekte";
import { findeProjekt, projekteMitSeite, titelMitTrennung } from "./projekte";

const basis: Projekt = {
  slug: "a",
  name: "A",
  kurz: "A.",
  beschreibung: ["Text"],
  technik: ["TypeScript"],
  status: "fertig",
  figur: "knoten",
};

describe("Projektdaten", () => {
  it("haben eindeutige, URL-taugliche Slugs", () => {
    const slugs = projekte.map((p) => p.slug);
    expect(new Set(slugs).size).toBe(slugs.length);
    for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(-[a-z0-9]+)*$/);
  });

  it("haben Beschreibung und Repository, sobald es eine Seite gibt", () => {
    for (const p of projekteMitSeite()) {
      expect(p.beschreibung.length, p.slug).toBeGreaterThan(0);
      expect(p.repoUrl, p.slug).toMatch(/^https:\/\/github\.com\//);
    }
  });

  it("behalten mit Trennstellen denselben Namen", () => {
    for (const p of projekte) expect(titelMitTrennung(p).replaceAll("\u00ad", "")).toBe(p.name);
  });

  it("nutzen nur sichere Demo-Adressen", () => {
    for (const p of projekte) if (p.demoUrl) expect(p.demoUrl).toMatch(/^https:\/\//);
  });
});

describe("Auswahl", () => {
  const liste: Projekt[] = [basis, { ...basis, slug: "b", status: "geplant" }];

  it("gibt nur begonnenen Projekten eine Seite", () => {
    expect(projekteMitSeite(liste).map((p) => p.slug)).toEqual(["a"]);
  });

  it("findet keine Seite für geplante oder unbekannte Projekte", () => {
    expect(findeProjekt("a", liste)?.name).toBe("A");
    expect(findeProjekt("b", liste)).toBeUndefined();
    expect(findeProjekt("x", liste)).toBeUndefined();
  });
});
