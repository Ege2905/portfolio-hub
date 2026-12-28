import type { Figur } from "./formen";

/** Bewegungsarten, die der Shader kennt. */
export const ART = { keine: 0, wehen: 1, drehen: 2, signal: 3, blinken: 4, blende: 5, glanz: 6 } as const;

export type Einstellung = {
  groesse: number;
  /** Leichte Neigung nach vorn, im Bogenmaß. */
  neigung: number;
  /** true: dreht sich ständig. false: pendelt nur, weil die Figur von vorn am besten wirkt. */
  rundum: boolean;
  art: number;
  farbe: [number, number, number];
};

export const einstellungen: Record<Figur, Einstellung> = {
  knoten: { groesse: 1.12, neigung: 0.35, rundum: true, art: ART.keine, farbe: [0.95, 0.8, 0.62] },
  stoff: { groesse: 1, neigung: 0.12, rundum: false, art: ART.wehen, farbe: [0.62, 0.74, 1] },
  koenig: { groesse: 1, neigung: 0.12, rundum: true, art: ART.glanz, farbe: [1, 0.86, 0.66] },
  wind: { groesse: 0.88, neigung: 0.1, rundum: false, art: ART.drehen, farbe: [0.6, 0.86, 0.92] },
  netz: { groesse: 0.86, neigung: 0.08, rundum: false, art: ART.signal, farbe: [0.8, 0.7, 1] },
  klammern: { groesse: 1.05, neigung: 0, rundum: false, art: ART.blinken, farbe: [1, 0.74, 0.66] },
  globus: { groesse: 0.95, neigung: 0.3, rundum: true, art: ART.signal, farbe: [0.66, 0.8, 1] },
  planet: { groesse: 0.95, neigung: 0.3, rundum: true, art: ART.signal, farbe: [0.7, 0.84, 1] },
  blende: { groesse: 0.92, neigung: 0.1, rundum: false, art: ART.blende, farbe: [1, 0.78, 0.55] },
  skizze: { groesse: 0.9, neigung: 0.05, rundum: false, art: ART.signal, farbe: [0.7, 0.92, 0.82] },
  gamepad: { groesse: 0.95, neigung: -0.35, rundum: false, art: ART.signal, farbe: [0.98, 0.7, 0.78] },
  galaxie: { groesse: 1.1, neigung: 0.55, rundum: true, art: ART.keine, farbe: [0.98, 0.84, 0.7] },
};
