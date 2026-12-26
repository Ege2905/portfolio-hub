import { annaehern, szeneBei, vorschauSchritt, type Vorschau } from "./ablauf";
import { einstellungen } from "./einstellungen";
import { punktwolke, zufall, type Figur } from "./formen";
import { farbShader, punktShader } from "./shader";

export type Szene = { figur: Figur; /** Verschiebung zur Seite, damit Platz für Text bleibt. */ x: number; groesse?: number };

type Optionen = {
  leinwand: HTMLCanvasElement;
  szenen: Szene[];
  abschnitte: HTMLElement[];
  beiWechsel?: (szene: number) => void;
  /** Meldet, ob die Figur gerade ganz verdeckt ist. */
  verdeckt?: () => boolean;
};

/** Platz einer Figur neben der Projektliste. Das breite Band wird dort kleiner gezeigt. */
const neben = (figur: Figur): Szene => ({ figur, x: 1.55, groesse: figur === "knoten" ? 0.62 : 1 });

export type Buehne = { zeige: (figur: Figur | null) => void; beende: () => void };

const HINTERGRUND = [0.027, 0.031, 0.051] as const;

function baueProgramm(gl: WebGLRenderingContext): WebGLProgram | null {
  const programm = gl.createProgram();
  for (const [typ, quelle] of [
    [gl.VERTEX_SHADER, punktShader],
    [gl.FRAGMENT_SHADER, farbShader],
  ] as const) {
    const shader = gl.createShader(typ);
    if (!shader) return null;
    gl.shaderSource(shader, quelle);
    gl.compileShader(shader);
    gl.attachShader(programm, shader);
  }
  gl.linkProgram(programm);
  if (gl.getProgramParameter(programm, gl.LINK_STATUS)) return programm;
  console.error("Shader-Fehler:", gl.getProgramInfoLog(programm));
  return null;
}

/** Startet die Partikel. Ohne WebGL bleibt der Hintergrund dunkel, die Texte funktionieren trotzdem. */
export function starteBuehne({ leinwand, szenen, abschnitte, beiWechsel, verdeckt }: Optionen): Buehne | null {
  const gl = leinwand.getContext("webgl", { antialias: false, alpha: false, powerPreference: "high-performance" });
  const programm = gl && baueProgramm(gl);
  if (!gl || !programm) return null;

  const abbruch = new AbortController();
  const hoere = { signal: abbruch.signal, passive: true } as const;
  const ruhig = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const schmal = () => window.innerWidth < 768;
  let anzahl = schmal() ? 22000 : 64000;
  const punkte = anzahl;

  gl.useProgram(programm);
  gl.enable(gl.BLEND);
  gl.blendFunc(gl.ONE, gl.ONE);
  gl.clearColor(...HINTERGRUND, 1);

  const orte = new Map<string, WebGLUniformLocation | null>();
  const u = (name: string) => {
    if (!orte.has(name)) orte.set(name, gl.getUniformLocation(programm, name));
    return orte.get(name) ?? null;
  };

  // ---- Punktwolken: werden beim ersten Gebrauch erzeugt und auf der Grafikkarte abgelegt ----
  const puffer = new Map<Figur, WebGLBuffer>();
  const lade = (daten: Float32Array<ArrayBuffer>) => {
    const b = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, daten, gl.STATIC_DRAW);
    return b;
  };
  const wolke = (figur: Figur) => {
    const da = puffer.get(figur);
    if (da) return da;
    const neu = lade(punktwolke(figur, punkte));
    puffer.set(figur, neu);
    return neu;
  };
  const attribute = {
    a: gl.getAttribLocation(programm, "a"),
    b: gl.getAttribLocation(programm, "b"),
    z: gl.getAttribLocation(programm, "z"),
  };
  const binde = (name: keyof typeof attribute, b: WebGLBuffer) => {
    const ort = attribute[name];
    gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.enableVertexAttribArray(ort);
    gl.vertexAttribPointer(ort, 4, gl.FLOAT, false, 0, 0);
  };
  const r = zufall(99);
  binde("z", lade(new Float32Array(punkte * 4).map(() => r())));

  // Übrige Figuren in kleinen Pausen vorbereiten, damit die Seite sofort bedienbar ist.
  const figuren = Object.keys(einstellungen) as Figur[];
  const offen = szenen.length > 1 ? [...figuren] : [];
  let vorrat = window.setTimeout(function naechste() {
    const figur = offen.shift();
    if (!figur) return;
    wolke(figur);
    vorrat = window.setTimeout(naechste, 40);
  }, 400);

  let dpr = 1;
  let maxDpr = 1.75;
  const messe = () => {
    dpr = Math.min(window.devicePixelRatio || 1, maxDpr);
    leinwand.width = Math.round(window.innerWidth * dpr);
    leinwand.height = Math.round(window.innerHeight * dpr);
    gl.viewport(0, 0, leinwand.width, leinwand.height);
  };
  messe();
  window.addEventListener("resize", messe, hoere);

  // ---- Eingaben ----
  const maus = { x: 0, y: 0, zielX: 0, zielY: 0, nah: 0 };
  const knall = { staerke: 0, x: 0, y: 0 };
  let schwung = 0;
  let griff: { x: number; y: number; weg: number } | null = null;

  const inSzene = (e: PointerEvent): [number, number] => [
    (e.clientX / window.innerWidth) * 2 - 1,
    1 - (e.clientY / window.innerHeight) * 2,
  ];
  window.addEventListener("pointermove", (e) => {
    if (griff) {
      const dx = e.clientX - griff.x;
      schwung += dx * 0.012;
      griff.weg += Math.abs(dx) + Math.abs(e.clientY - griff.y);
      griff.x = e.clientX;
      griff.y = e.clientY;
    }
    if (e.pointerType === "touch" || ruhig) return;
    [maus.zielX, maus.zielY] = inSzene(e);
    maus.nah = 1;
  }, hoere);
  window.addEventListener("pointerdown", (e) => {
    if (e.button !== 0 || (e.target as Element).closest("a, button, p, h1, h2")) return;
    griff = { x: e.clientX, y: e.clientY, weg: 0 };
  }, hoere);
  window.addEventListener("pointerup", (e) => {
    if (griff && griff.weg < 8 && !ruhig) {
      const [x, y] = inSzene(e);
      const seite = window.innerWidth / window.innerHeight;
      knall.staerke = 1;
      knall.x = (x * seite * 4.6) / 2.05;
      knall.y = (y * 4.6) / 2.05;
    }
    griff = null;
  }, hoere);
  window.addEventListener("pointercancel", () => { griff = null; }, hoere);

  // ---- Ablauf ----
  const texte = abschnitte.map((s) => s.firstElementChild as HTMLElement | null);
  const stelle = () =>
    szeneBei(window.scrollY, window.innerHeight,
      abschnitte.map((s) => ({ oben: s.offsetTop, hoehe: s.offsetHeight })));
  const letzte = szenen.length - 1;
  const ruheFigur = figuren.indexOf(szenen[letzte].figur);

  let wunsch = ruheFigur;
  let vorschau: Vorschau = { von: ruheFigur, nach: ruheFigur, m: 0 };
  let p = stelle();
  let intro = ruhig || p > 0.05 ? 1 : 0;
  let gemeldet = -1;
  let winkel = 0;
  let t = 0;
  let vorher = performance.now();
  let bild = 0;
  const messung = { bilder: 0, zeit: 0 };

  const setze = (kuerzel: "A" | "B", name: "a" | "b", { figur, x, groesse = 1 }: Szene) => {
    const e = einstellungen[figur];
    const seite = window.innerWidth / window.innerHeight;
    const mobil = schmal();
    binde(name, wolke(figur));
    gl.uniform1f(u(`n${kuerzel}`), e.neigung);
    gl.uniform1f(u(`w${kuerzel}`), e.rundum ? winkel : Math.sin(winkel) * 0.55);
    gl.uniform1f(u(`s${kuerzel}`), e.groesse * groesse * (mobil ? 0.54 : Math.min(1, 0.45 + seite * 0.33)));
    gl.uniform1f(u(`art${kuerzel}`), e.art);
    gl.uniform2f(u(`o${kuerzel}`), mobil ? 0 : x * Math.min(1.15, seite / 1.7), mobil ? 0.62 : 0);
    gl.uniform3fv(u(`f${kuerzel}`), e.farbe);
  };

  const zeichne = (jetzt: number) => {
    // Verdeckt? Dann nicht rechnen, sonst bremst die Bühne die Demo auf der Projektseite.
    if (verdeckt?.()) {
      vorher = jetzt;
      bild = requestAnimationFrame(zeichne);
      return;
    }
    const roh = (jetzt - vorher) / 1000;
    const dt = Math.min(roh, 0.1);
    vorher = jetzt;
    if (!ruhig) {
      t += dt;
      winkel += dt * 0.16;
    }
    winkel += schwung * Math.min(1, dt * 6);
    schwung = annaehern(schwung, 0, 6, dt);
    knall.staerke = annaehern(knall.staerke, 0, 1.9, dt);
    maus.x = annaehern(maus.x, maus.zielX, 4, dt);
    maus.y = annaehern(maus.y, maus.zielY, 4, dt);
    p = ruhig ? Math.round(stelle()) : annaehern(p, stelle(), 5, dt);

    // Zu langsam? Dann einmalig mit weniger Punkten und geringerer Auflösung weiter.
    if (anzahl === punkte && roh < 0.2) {
      messung.bilder++;
      messung.zeit += roh;
      if (messung.bilder === 90) {
        if (messung.zeit / 90 > 0.026) {
          anzahl = Math.round(punkte * 0.45);
          maxDpr = 1;
          messe();
        }
        messung.bilder = 0;
        messung.zeit = 0;
      }
    }

    let von: Szene;
    let nach: Szene;
    let m: number;
    if (intro < 1) {
      intro = Math.min(1, intro + dt / 2.6);
      if (p > 0.1) intro = 1;
      von = { figur: "galaxie", x: 0 };
      nach = szenen[0];
      m = intro;
    } else if (letzte > 0 && p > letzte - 0.01) {
      vorschau = vorschauSchritt(vorschau, wunsch, ruhig ? 1 : dt);
      const an = (i: number) => (i === ruheFigur ? szenen[letzte] : neben(figuren[i]));
      von = an(vorschau.von);
      nach = an(vorschau.nach);
      m = vorschau.m;
    } else {
      if (p < letzte - 1) vorschau = { von: ruheFigur, nach: ruheFigur, m: 0 };
      const i = Math.min(Math.floor(p), Math.max(0, letzte - 1));
      von = szenen[i];
      nach = szenen[Math.min(i + 1, letzte)];
      if (i + 1 === letzte && vorschau.von !== ruheFigur) nach = neben(figuren[vorschau.von]);
      m = p - i;
    }

    gl.clear(gl.COLOR_BUFFER_BIT);
    setze("A", "a", von);
    setze("B", "b", nach);
    gl.uniform1f(u("t"), t);
    gl.uniform1f(u("m"), m);
    gl.uniform1f(u("px"), dpr * Math.max(0.8, window.innerHeight / 900));
    gl.uniform1f(u("seite"), window.innerWidth / window.innerHeight);
    gl.uniform1f(u("ruhe"), ruhig ? 0 : 1);
    gl.uniform1f(u("nah"), maus.nah);
    gl.uniform2f(u("maus"), maus.x, maus.y);
    gl.uniform1f(u("knall"), knall.staerke);
    gl.uniform2f(u("knallOrt"), knall.x, knall.y);
    gl.drawArrays(gl.POINTS, 0, anzahl);

    if (letzte > 0) {
      texte.forEach((el, i) => {
        if (!el) return;
        const d = p - i;
        const sicht = Math.max(0, 1 - Math.abs(d) * 3.2);
        el.style.opacity = sicht.toFixed(3);
        el.style.pointerEvents = sicht > 0.5 ? "" : "none";
        if (!ruhig) el.style.transform = `translateY(${(-d * 90).toFixed(1)}px)`;
      });
    }
    const nah = Math.round(p);
    if (nah !== gemeldet) {
      gemeldet = nah;
      beiWechsel?.(nah);
    }
    bild = requestAnimationFrame(zeichne);
  };
  bild = requestAnimationFrame(zeichne);

  return {
    zeige: (figur) => { wunsch = figur ? figuren.indexOf(figur) : ruheFigur; },
    beende: () => {
      cancelAnimationFrame(bild);
      clearTimeout(vorrat);
      abbruch.abort();
      puffer.forEach((b) => gl.deleteBuffer(b));
      gl.deleteProgram(programm);
    },
  };
}
