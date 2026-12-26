import { describe, expect, it } from "vitest";
import { annaehern, szeneBei, vorschauSchritt, type Vorschau } from "./ablauf";
import { einstellungen } from "./einstellungen";
import { formen, punktwolke, type Figur } from "./formen";

const figuren = Object.keys(formen) as Figur[];

describe("Figuren", () => {
  it.each(figuren)("%s besteht aus gültigen Punkten in Sichtweite", (figur) => {
    const daten = punktwolke(figur, 3000);
    expect(daten).toHaveLength(12000);
    expect(daten.every(Number.isFinite)).toBe(true);
    expect(daten.every((v) => Math.abs(v) < 4)).toBe(true);
    expect(einstellungen[figur]).toBeDefined();
  });

  it("sehen bei jedem Aufruf gleich aus", () => {
    expect(punktwolke("gamepad", 200)).toEqual(punktwolke("gamepad", 200));
  });
});

describe("szeneBei", () => {
  const kaesten = [
    { oben: 0, hoehe: 1500 },
    { oben: 1500, hoehe: 1700 },
    { oben: 3200, hoehe: 1000 },
  ];
  const bei = (y: number) => szeneBei(y, 1000, kaesten);

  it("hält eine Szene, bis ihr letzter Bildschirm beginnt", () => {
    expect(bei(0)).toBe(0);
    expect(bei(500)).toBe(0);
    expect(bei(1500)).toBe(1);
    expect(bei(2200)).toBe(1);
  });

  it("wechselt gleichmäßig und bleibt am Ende stehen", () => {
    expect(bei(1000)).toBeCloseTo(0.5);
    expect(bei(2700)).toBeCloseTo(1.5);
    expect(bei(9999)).toBe(2);
  });

  it("verträgt überscrollen nach oben und Seiten ohne Abschnitte", () => {
    expect(bei(-80)).toBe(0);
    expect(szeneBei(300, 1000, [])).toBe(0);
  });
});

describe("Bewegung", () => {
  it("nähert sich unabhängig von der Bildrate an", () => {
    let langsam = 0;
    let schnell = 0;
    for (let i = 0; i < 30; i++) langsam = annaehern(langsam, 1, 5, 1 / 30);
    for (let i = 0; i < 144; i++) schnell = annaehern(schnell, 1, 5, 1 / 144);
    expect(langsam).toBeCloseTo(schnell, 6);
  });

  const laufe = (v: Vorschau, wunsch: number, schritte: number) => {
    for (let i = 0; i < schritte; i++) v = vorschauSchritt(v, wunsch, 1 / 60);
    return v;
  };

  it("verwandelt sich bis zum Ziel und bleibt dann ruhig", () => {
    expect(laufe({ von: 0, nach: 0, m: 0 }, 3, 120)).toEqual({ von: 3, nach: 3, m: 0 });
  });

  it("springt nicht, wenn sich der Wunsch unterwegs ändert", () => {
    const halb = laufe({ von: 0, nach: 0, m: 0 }, 3, 30);
    const danach = vorschauSchritt(halb, 5, 1 / 60);
    expect(danach.nach).toBe(3);
    expect(danach.m - halb.m).toBeLessThan(0.1);
    expect(laufe(danach, 5, 180).von).toBe(5);
  });
});
