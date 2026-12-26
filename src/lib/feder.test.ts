import { describe, expect, it } from "vitest";
import { abstossung, istRuhig, ruhend, schritt } from "./feder";

const OHNE = { x: 0, y: 0 };

describe("schritt", () => {
  it("lässt einen ruhenden Buchstaben ruhen", () => {
    expect(schritt(ruhend(), OHNE, 1 / 120)).toEqual(ruhend());
  });

  it("schwingt nach einer Auslenkung zurück zur Ruhelage", () => {
    let k = { ...ruhend(), x: 80, y: -40, winkel: 20 };
    for (let i = 0; i < 120 * 5; i++) k = schritt(k, OHNE, 1 / 120);
    expect(istRuhig(k)).toBe(true);
  });

  it("schwingt sich nicht über die Auslenkung hinaus auf", () => {
    let k = { ...ruhend(), x: 80 };
    let groesste = 0;
    for (let i = 0; i < 600; i++) {
      k = schritt(k, OHNE, 1 / 120);
      groesste = Math.max(groesste, Math.abs(k.x));
    }
    expect(groesste).toBeLessThanOrEqual(80);
  });
});

describe("abstossung", () => {
  it("drückt vom Zeiger weg", () => {
    expect(abstossung(10, 0, 100, 50).x).toBeGreaterThan(0);
    expect(abstossung(-10, 0, 100, 50).x).toBeLessThan(0);
  });

  it("wirkt außerhalb des Radius nicht", () => {
    expect(abstossung(100, 0, 100, 50)).toEqual(OHNE);
  });

  it("bleibt endlich, wenn der Zeiger genau auf dem Buchstaben liegt", () => {
    expect(abstossung(0, 0, 100, 50)).toEqual({ x: 0, y: -50 });
  });
});
