/** Zustand eines Buchstabens: Abstand zur Ruhelage, Geschwindigkeit und Drehung. */
export type Koerper = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  winkel: number;
  vWinkel: number;
};

export type Kraft = { x: number; y: number };

const STEIFIGKEIT = 90;
const DAEMPFUNG = 7;

export function ruhend(): Koerper {
  return { x: 0, y: 0, vx: 0, vy: 0, winkel: 0, vWinkel: 0 };
}

/**
 * Rechnet einen Zeitschritt weiter. Die Feder zieht zur Ruhelage zurück, die
 * Dämpfung bremst. Erst die Geschwindigkeit, dann die Position zu ändern
 * (semi-implizites Euler-Verfahren) hält die Schwingung stabil.
 */
export function schritt(k: Koerper, kraft: Kraft, dt: number): Koerper {
  const vx = k.vx + (kraft.x - STEIFIGKEIT * k.x - DAEMPFUNG * k.vx) * dt;
  const vy = k.vy + (kraft.y - STEIFIGKEIT * k.y - DAEMPFUNG * k.vy) * dt;
  const drehkraft = kraft.x * 0.12;
  const vWinkel =
    k.vWinkel + (drehkraft - STEIFIGKEIT * k.winkel - DAEMPFUNG * k.vWinkel) * dt;
  return {
    x: k.x + vx * dt,
    y: k.y + vy * dt,
    vx,
    vy,
    winkel: k.winkel + vWinkel * dt,
    vWinkel,
  };
}

/** Abstoßung durch den Zeiger: am Zeiger am stärksten, ab `radius` null. */
export function abstossung(dx: number, dy: number, radius: number, staerke: number): Kraft {
  const abstand = Math.hypot(dx, dy);
  if (abstand >= radius) return { x: 0, y: 0 };
  if (abstand === 0) return { x: 0, y: -staerke };
  const betrag = staerke * (1 - abstand / radius);
  return { x: (dx / abstand) * betrag, y: (dy / abstand) * betrag };
}

export function istRuhig(k: Koerper): boolean {
  return (
    Math.abs(k.x) + Math.abs(k.y) + Math.abs(k.winkel) < 0.1 &&
    Math.abs(k.vx) + Math.abs(k.vy) + Math.abs(k.vWinkel) < 0.5
  );
}
