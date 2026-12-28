/**
 * Jede Form beschreibt eine 3D-Figur als Punktwolke. Eine Form ist eine Funktion,
 * die bei jedem Aufruf einen zufälligen Punkt [x, y, z, w] auf der Figur liefert.
 * w steuert die Bewegung im Shader, 0 bedeutet: keine besondere Bewegung.
 */
export type Zufall = () => number;
type Punkt3 = [number, number, number];
export type Punkt = [number, number, number, number];
type Form = (r: Zufall) => Punkt;

const VOLL = Math.PI * 2;

/** Zufallszahlen mit festem Startwert: Die Figuren sehen bei jedem Besuch gleich aus. */
export function zufall(start: number): Zufall {
  let s = start >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function aufKugel(r: Zufall, radius: number): Punkt3 {
  const y = r() * 2 - 1;
  const a = r() * VOLL;
  const s = Math.sqrt(1 - y * y);
  return [radius * s * Math.cos(a), radius * y, radius * s * Math.sin(a)];
}

const plus = (a: Punkt3, b: Punkt3): Punkt3 => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
const zwischen = (a: Punkt3, b: Punkt3, t: number): Punkt3 => [
  a[0] + (b[0] - a[0]) * t,
  a[1] + (b[1] - a[1]) * t,
  a[2] + (b[2] - a[2]) * t,
];
const waehle = <T>(r: Zufall, liste: readonly T[]): T => liste[Math.floor(r() * liste.length)];

/** Verschlungenes Band (Torusknoten) für die Startseite. */
const knoten: Form = (r) => {
  const kurve = (t: number): Punkt3 => {
    const radius = 1.15 + 0.42 * Math.cos(3 * t);
    return [
      radius * Math.cos(2 * t) * 1.35,
      0.68 * Math.sin(3 * t),
      radius * Math.sin(2 * t) * 1.1,
    ];
  };
  const u = r() * VOLL;
  const v = r() * VOLL;
  const dicke = 0.3 + 0.1 * Math.sin(u * 5);
  const p = kurve(u);
  const q = kurve(u + 0.01);
  const l = Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]);
  const t: Punkt3 = [(q[0] - p[0]) / l, (q[1] - p[1]) / l, (q[2] - p[2]) / l];
  // Zwei Achsen quer zum Band spannen den runden Querschnitt auf.
  const m = Math.hypot(t[0], t[1]) || 1;
  const e: Punkt3 = [t[1] / m, -t[0] / m, 0];
  const f: Punkt3 = [-t[2] * e[1], t[2] * e[0], t[0] * e[1] - t[1] * e[0]];
  const c = Math.cos(v) * dicke;
  const s = Math.sin(v) * dicke;
  return [p[0] + c * e[0] + s * f[0], p[1] + c * e[1] + s * f[1], p[2] + s * f[2], 0];
};

/** Hängendes Tuch. w wächst nach unten: Dort weht es stärker. */
const stoff: Form = (r) => {
  const x = r() * 2 - 1;
  const y = r() * 2 - 1;
  const frei = (1 - y) / 2;
  return [
    x * 1.45 + 0.12 * Math.sin(y * 3),
    y * 1.35 + 0.2 * Math.cos(x * 5) * frei,
    0.3 * Math.sin(x * 6 + y * 2.5) * (0.35 + frei),
    frei,
  ];
};

/** Umriss des Schachkönigs als [Höhe, Radius], wird einmal um die Achse gedreht. */
const PROFIL = [
  [-1.55, 0.02], [-1.55, 0.74], [-1.4, 0.78], [-1.3, 0.7], [-1.24, 0.56], [-1.1, 0.6],
  [-1.02, 0.46], [-0.7, 0.32], [-0.2, 0.24], [0.28, 0.22], [0.4, 0.3], [0.46, 0.46],
  [0.54, 0.46], [0.6, 0.28], [0.68, 0.26], [0.92, 0.38], [1.1, 0.44], [1.16, 0.36],
  [1.24, 0.16], [1.3, 0.1],
] as const;
// Größere Ringe brauchen mehr Punkte, deshalb wird nach Fläche gewichtet.
const PROFIL_SUMME: number[] = [];
for (let i = 1; i < PROFIL.length; i++) {
  const [h1, r1] = PROFIL[i - 1];
  const [h2, r2] = PROFIL[i];
  const flaeche = Math.hypot(h2 - h1, r2 - r1) * (r1 + r2 + 0.05);
  PROFIL_SUMME.push((PROFIL_SUMME[i - 2] ?? 0) + flaeche);
}
const koenig: Form = (r) => {
  if (r() < 0.05) {
    const quer = r() - 0.5;
    const b = (r() - 0.5) * 0.08;
    const c = (r() - 0.5) * 0.08;
    return r() < 0.55 ? [b, 1.48 + quer * 0.36, c, 0] : [quer * 0.28, 1.52 + b, c, 0];
  }
  const z = r() * PROFIL_SUMME[PROFIL_SUMME.length - 1];
  const i = PROFIL_SUMME.findIndex((s) => s >= z);
  const [h1, r1] = PROFIL[i];
  const [h2, r2] = PROFIL[i + 1];
  const t = r();
  const radius = r1 + (r2 - r1) * t;
  const a = r() * VOLL;
  return [radius * Math.cos(a), h1 + (h2 - h1) * t, radius * Math.sin(a), 0];
};

/** Mast-Position und Größe der Windräder. Der Shader dreht die Flügel um dieselben Naben. */
export const WINDRAEDER = [
  { x: 0.1, z: 0.3, s: 1 },
  { x: -1.35, z: -0.5, s: 0.66 },
  { x: 1.45, z: -0.8, s: 0.56 },
] as const;
const windrad = (r: Zufall, nr: number): Punkt => {
  const { x, z, s } = WINDRAEDER[nr];
  const nabe = 0.55 * s;
  const art = r();
  if (art < 0.32) {
    const t = r();
    const a = r() * VOLL;
    const radius = (0.055 - 0.03 * t) * s;
    return [x + radius * Math.cos(a), -1.6 + t * (1.6 + nabe), z + radius * Math.sin(a), 0];
  }
  if (art < 0.38) return [...plus(aufKugel(r, 0.075 * s), [x, nabe, z + 0.08]), 0];
  const winkel = (Math.floor(r() * 3) * VOLL) / 3 + nr;
  const t = Math.pow(r(), 0.8);
  const breite = (0.115 * (1 - t) + 0.018) * Math.min(1, t * 9 + 0.2) * s;
  const quer = (r() * 1.3 - 0.3) * breite;
  const lang = t * 1.15 * s;
  return [
    x + Math.cos(winkel) * lang - Math.sin(winkel) * quer,
    nabe + Math.sin(winkel) * lang + Math.cos(winkel) * quer,
    z + 0.09 + (r() - 0.5) * 0.03,
    nr + 1,
  ];
};
const wind: Form = (r) => {
  const q = r();
  if (q < 0.24) {
    const x = (r() * 2 - 1) * 2.4;
    const z = (r() * 2 - 1) * 1.6;
    return [x, -1.6 + 0.09 * Math.sin(x * 2.3 + z) + 0.06 * Math.sin(z * 4), z, 0];
  }
  return windrad(r, q < 0.62 ? 0 : q < 0.82 ? 1 : 2);
};

const SCHICHTEN = [5, 8, 8, 4].map((anzahl, l) =>
  Array.from(
    { length: anzahl },
    (_, k): Punkt3 => [l - 1.5, (k - (anzahl - 1) / 2) * 0.4, k % 2 ? 0.22 : -0.22],
  ),
);
/** Neuronales Netz. w ist 1 plus der Weg von links nach rechts: So läuft das Signal hindurch. */
const netz: Form = (r) => {
  if (r() < 0.42) {
    const l = Math.floor(r() * 4);
    return [...plus(aufKugel(r, 0.085), waehle(r, SCHICHTEN[l])), 1 + l / 3];
  }
  const l = Math.floor(r() * 3);
  const t = r();
  return [...zwischen(waehle(r, SCHICHTEN[l]), waehle(r, SCHICHTEN[l + 1]), t), 1 + (l + t) / 3];
};

/** Mittellinie der linken geschweiften Klammer, t läuft von 0 (oben) bis 1 (unten). */
const klammerLinie = (t: number): [number, number] => {
  const h = Math.abs(t * 2 - 1); // 1 an den Enden, 0 an der Spitze
  const x = -0.72 - 0.3 * Math.exp(-h * 9) + 0.36 * Math.pow(h, 9);
  return [x, 1.25 * (1 - 2 * t)];
};
/** Geschweifte Klammern mit blinkendem Cursor (w = 1). */
const klammern: Form = (r) => {
  if (r() < 0.09) return [(r() - 0.5) * 0.12, (r() - 0.5) * 0.9, (r() - 0.5) * 0.12, 1];
  const t = r();
  const [x, y] = klammerLinie(t);
  const dicke = 0.05 + 0.1 * Math.sin(Math.PI * Math.abs(t * 2 - 1));
  const p = aufKugel(r, dicke);
  const seite = r() < 0.5 ? 1 : -1;
  return [(x + p[0]) * seite, y + p[1], p[2] * 1.8, 0];
};

const ortZufall = zufall(12);
const ORTE = Array.from({ length: 11 }, () => aufKugel(ortZufall, 1.3));
/** Weltkugel mit Routen. w ist auf den Routen 1 plus der Weg zwischen zwei Orten. */
const globus: Form = (r) => {
  const q = r();
  if (q < 0.25) {
    const breite = ((Math.floor(r() * 9) - 4) / 10) * Math.PI;
    const a = r() * VOLL;
    return [1.3 * Math.cos(breite) * Math.cos(a), 1.3 * Math.sin(breite), 1.3 * Math.cos(breite) * Math.sin(a), 0];
  }
  if (q < 0.5) {
    const laenge = (Math.floor(r() * 18) / 18) * VOLL;
    const b = (r() - 0.5) * Math.PI;
    return [1.3 * Math.cos(b) * Math.cos(laenge), 1.3 * Math.sin(b), 1.3 * Math.cos(b) * Math.sin(laenge), 0];
  }
  if (q < 0.62) return [...plus(aufKugel(r, 0.05), waehle(r, ORTE)), 0];
  const i = Math.floor(r() * ORTE.length);
  const t = r();
  const m = zwischen(ORTE[i], ORTE[(i + 1) % ORTE.length], t);
  const l = Math.hypot(...m) || 1;
  const hoehe = 1.3 + 0.42 * Math.sin(t * Math.PI);
  const streu = () => (r() - 0.5) * 0.012;
  return [(m[0] / l) * hoehe + streu(), (m[1] / l) * hoehe + streu(), (m[2] / l) * hoehe + streu(), 1 + t];
};

/**
 * Land und Meer als Raster von 120 mal 60 Feldern, ein Bit pro Feld, oben links ist 180° West am Nordpol.
 * Berechnet aus den gemeinfreien Ländergrenzen von Natural Earth.
 */
const LANDKARTE = atob(
  "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAH4P+AAAAAAAAAAAAAAAD/P//ABYAAAYAAAAAAABbcf/+AAAACADwAAAAAAcrMB/+AAAAgX/dhAAAYABy/g/wAAEADf///+Ax////64/gAB/z/f/////I////6weBgDv///////+B///+DAMAAPf//////9cAIP/+DoAACLf/////+BAAAH//j8AACGf/////4DAAAB//7+AAFv///////CAAAAf//wAAB////////AAAAAf//wAAB/9c////8AAAAAf//gAAF28d////5AAAAAf/+AAAHBz+///9gAAAAAf/+AAAHCX8///+iAAAAAP/8AAAD4A////8MAAAAAH/4AAAH+Z////8QAAAAAB8IAAAP//9///+AAAAAAA8AAAAf//+P//8AAAAAAAYEAAAf//fx//wAAAAAAAcggAAf//Pg8egAAAAAAAHgAAAf//vA4XCAAAAAAAAwAAA///8AYDAAAAAAAAARwAAf//+AYBAAAAAAAAAD8AAP//+AAABAAAAAAAAD/gAEH/8AAIMAAAAAAAAD/gAAH/4AAG4AAAAAAAAH/YAAH/wAACaoAAAAAAAH/+AAD/gAACAHAAAAAAAH//AAD/gAAAwDgAAAAAAD//AAB/gAAAAAAAIAAAAB/+AAD/yAAAAZAAAAAAAA/+AAD/mAAAB/AAAAAAAAf+AAD/EAAAD/gAAAAAAAf8AAB/MAAAP/wAAAAAAA/wAAB+AAAAP/4AAAAAAA/wAAB+AAAAP/4AAAAAAA/gAAA8AAAAH/4AAAAAAA/AAAAgAAAAEDwAAAAAAB+AAAAAAAAAABwCAAAAAB4AAAAAAAAAAAACAAAAAAwAAAAAAAAAAAAEAAAAABwAAAAAAAAAAAAIAAAAABgAAAAAAAAAAAAAAAAAABgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQAAAAAHwD///AAAAAAAA4AAALD/+/////AAAAAH08AAf/////////wAB////gAP//////////AAj///+gcP/////////+AAH////5////////////gAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
);
const LAND: number[] = [];
for (let i = 0; i < 120 * 60; i++) if (LANDKARTE.charCodeAt(i >> 3) & (128 >> (i & 7))) LAND.push(i);
/** Felder nah am Äquator sind größer und brauchen mehr Punkte. */
const feldbreite = (feld: number) => Math.sin(((Math.floor(feld / 120) + 0.5) / 60) * Math.PI);

/** Die Buchstaben des Schriftzugs, je sieben Zeilen mit fünf Punkten. */
const BUCHSTABEN = [
  [".###.", "#...#", "#....", "#.###", "#...#", "#...#", ".###."],
  ["#....", "#....", "#....", "#....", "#....", "#....", "#####"],
  ["####.", "#...#", "#...#", "####.", "#...#", "#...#", "####."],
  ["#####", "#....", "#....", "####.", "#....", "#....", "#####"],
  [".####", "#....", "#....", ".###.", "....#", "....#", "####."],
];
const SCHRIFT = BUCHSTABEN.flatMap((zeilen, b) =>
  zeilen.flatMap((zeile, y) => [...zeile].flatMap((zeichen, x) => (zeichen === "#" ? [[b * 6 + x, y]] : []))),
);

/** Erde mit Kontinenten und dem Schriftzug GLBES als Ring. w ist auf dem Ring 1 plus der Weg: So läuft ein Licht herum. */
const planet: Form = (r) => {
  const q = r();
  if (q < 0.36) {
    // Fünfmal der Schriftzug rundherum, dazwischen je eine Lücke, so breit wie ein Buchstabe.
    const [spalte, zeile] = waehle(r, SCHRIFT);
    const weg = (Math.floor(r() * 5) + (spalte + r()) / 36) / 5;
    const a = weg * VOLL;
    return [1.75 * Math.sin(a), (3 - zeile + r() - 0.5) * 0.062, 1.75 * Math.cos(a), 1 + weg];
  }
  if (q < 0.42) return [...aufKugel(r, 1.15), 0];
  let feld = waehle(r, LAND);
  while (r() > feldbreite(feld)) feld = waehle(r, LAND);
  const laenge = (((feld % 120) + r()) / 120) * VOLL;
  const breite = (0.5 - (Math.floor(feld / 120) + r()) / 60) * Math.PI;
  const s = 1.17 * Math.cos(breite);
  return [s * Math.sin(laenge), 1.17 * Math.sin(breite), s * Math.cos(laenge), 0];
};

/** Kamerablende: Ringe des Objektivs und sieben Lamellen (w = 1), die sich drehen. */
const blende: Form = (r) => {
  const a = r() * VOLL;
  const q = r();
  if (q < 0.42) {
    const ring = waehle(r, [
      [1.45, 0.25], [1.45, -0.25], [1.32, 0.3], [1.16, 0.12],
    ] as const);
    return [ring[0] * Math.cos(a), ring[0] * Math.sin(a), ring[1] + (r() - 0.5) * 0.05, 0];
  }
  if (q < 0.55) return [1.45 * Math.cos(a), 1.45 * Math.sin(a), (r() - 0.5) * 0.5, 0];
  // Jede Lamellenkante ist eine Gerade, die die Öffnung in der Mitte streift.
  const k = (Math.floor(r() * 7) / 7) * VOLL;
  const oeffnung = 0.46;
  const lang = Math.pow(r(), 1.4) * Math.sqrt(1.14 ** 2 - oeffnung ** 2) - 0.2;
  const tief = r() < 0.6 ? 0 : Math.pow(r(), 2) * 0.3;
  const x = oeffnung + tief;
  return [
    x * Math.cos(k) - lang * Math.sin(k),
    x * Math.sin(k) + lang * Math.cos(k),
    (r() - 0.5) * 0.04,
    1,
  ];
};

/** Drei Freihandlinien und ein Rahmen. w ist 1 plus der Weg: Ein Lichtpunkt zeichnet sie nach. */
const skizze: Form = (r) => {
  const q = r();
  const dick = () => (r() - 0.5) * 0.05;
  if (q < 0.26) {
    const t = r() * 2 - 1;
    const seite = r() < 0.5 ? 1 : -1;
    return r() < 0.6
      ? [t * 1.6, seite * 1.05 + dick(), dick(), 0]
      : [seite * 1.6 + dick(), t * 1.05, dick(), 0];
  }
  const t = r();
  if (q < 0.58) {
    const a = t * VOLL * 4;
    return [-1.25 + t * 2.3 + 0.28 * Math.cos(a) + dick(), 0.35 + 0.3 * Math.sin(a) + dick(), 0.1 + dick(), 1 + t];
  }
  if (q < 0.8) {
    const a = t * VOLL * 1.08;
    return [-0.75 + 0.42 * Math.cos(a) + dick(), -0.5 + 0.32 * Math.sin(a) + 0.05 * t + dick(), 0.2 + dick(), 1 + t];
  }
  // Pfeil: Schaft und zwei Spitzen
  if (t < 0.7) return [-0.2 + (t / 0.7) * 1.35, -0.62 + 0.14 * Math.sin((t / 0.7) * 3.1) + dick(), 0.2 + dick(), 1 + t];
  const u = (t - 0.7) / 0.3;
  const seite = r() < 0.5 ? 1 : -1;
  return [1.15 - u * 0.28, -0.61 + seite * u * 0.24, 0.2 + dick(), 1 + t];
};

const KNOEPFE: [number, number][] = [[0.86, 0.42], [1.06, 0.22], [0.66, 0.22], [0.86, 0.02]];
const imGehaeuse = (x: number, y: number) => {
  const a = Math.abs(x);
  const mitte = a < 0.95 && Math.abs(y - 0.2) < 0.48;
  const schulter = Math.hypot(a - 0.86, y - 0.16) < 0.56;
  // Griff: Strecke von der Schulter schräg nach unten außen
  const t = Math.min(1, Math.max(0, ((a - 0.95) * 0.35 + (0.05 - y) * 0.85) / 0.845));
  const griff = Math.hypot(a - 0.95 - 0.35 * t, y - 0.05 + 0.85 * t) < 0.44 - 0.16 * t;
  return mitte || schulter || griff;
};
/** Gamepad. Die vier Knöpfe (w = 1 bis 1,75) leuchten nacheinander auf. */
const gamepad: Form = (r) => {
  const q = r();
  const a = r() * VOLL;
  if (q < 0.14) {
    const i = Math.floor(r() * 4);
    const radius = 0.09 * Math.sqrt(r());
    return [KNOEPFE[i][0] + radius * Math.cos(a), KNOEPFE[i][1] + radius * Math.sin(a), 0.36, 1 + i / 4];
  }
  if (q < 0.24) {
    const lang = (r() - 0.5) * 0.46;
    const quer = (r() - 0.5) * 0.14;
    return r() < 0.5 ? [-0.86 + lang, 0.22 + quer, 0.34, 0] : [-0.86 + quer, 0.22 + lang, 0.34, 0];
  }
  if (q < 0.34) {
    const seite = r() < 0.5 ? 1 : -1;
    const radius = r() < 0.6 ? 0.2 : 0.13;
    return [seite * 0.4 + radius * Math.cos(a), -0.1 + radius * Math.sin(a), 0.4, 0];
  }
  let x = 0;
  let y = 0;
  do {
    x = (r() * 2 - 1) * 1.75;
    y = r() * 2 - 1.25;
  } while (!imGehaeuse(x, y));
  // Am Rand rückt die Oberfläche nach hinten, das ergibt die runde Form.
  let innen = 0;
  for (let k = 0; k < 8; k++) {
    const w = (k / 8) * VOLL;
    if (imGehaeuse(x + 0.12 * Math.cos(w), y + 0.12 * Math.sin(w))) innen++;
  }
  const tiefe = 0.06 + 0.24 * (innen / 8);
  return [x, y, r() < 0.65 ? tiefe : -tiefe, 0];
};

/** Spiralgalaxie als Hintergrund der Übersicht. */
const galaxie: Form = (r) => {
  const radius = 0.25 + Math.pow(r(), 0.6) * 3.4;
  const a = radius * 1.9 + (Math.floor(r() * 3) * VOLL) / 3 + ((r() - 0.5) * 0.72) / radius;
  const hoehe = (r() - 0.5) * (0.35 * Math.exp(-radius * 0.5) + 0.05);
  return [radius * Math.cos(a), hoehe, radius * Math.sin(a), 0];
};

export const formen = {
  knoten, stoff, koenig, wind, netz, klammern, globus, planet, blende, skizze, gamepad, galaxie,
} satisfies Record<string, Form>;

export type Figur = keyof typeof formen;

/** Erzeugt die Punktwolke einer Figur, vier Zahlen pro Punkt. */
export function punktwolke(figur: Figur, anzahl: number): Float32Array<ArrayBuffer> {
  const r = zufall(7);
  const daten = new Float32Array(anzahl * 4);
  for (let i = 0; i < anzahl; i++) daten.set(formen[figur](r), i * 4);
  return daten;
}
