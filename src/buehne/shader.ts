import { WINDRAEDER } from "./formen";

const naben = WINDRAEDER.map((w) => `vec2(${w.x.toFixed(3)}, ${(0.55 * w.s).toFixed(3)})`);

/**
 * Läuft auf der Grafikkarte, einmal pro Punkt und Bild. Bekommt die Position des
 * Punkts in zwei Figuren (a und b) und mischt sie: m = 0 zeigt a, m = 1 zeigt b.
 */
export const punktShader = `
precision highp float;
attribute vec4 a, b, z;
uniform float t, m, px, nA, nB, wA, wB, sA, sB, artA, artB, seite, ruhe, nah, knall;
uniform vec2 oA, oB, maus, knallOrt;
uniform vec3 fA, fB;
varying vec4 farbe;

mat3 drehY(float w) { float c = cos(w), s = sin(w); return mat3(c, 0., -s, 0., 1., 0., s, 0., c); }
mat3 drehX(float w) { float c = cos(w), s = sin(w); return mat3(1., 0., 0., 0., c, s, 0., -s, c); }
vec2 dreh(vec2 p, float w) { float c = cos(w), s = sin(w); return vec2(c * p.x - s * p.y, s * p.x + c * p.y); }

vec3 wirbel(vec3 p) {
  return vec3(
    sin(p.y * 1.7 + t * .31) + cos(p.z * 1.3 - t * .2),
    sin(p.z * 1.5 + t * .27) + cos(p.x * 1.4 + t * .23),
    sin(p.x * 1.6 - t * .25) + cos(p.y * 1.2 + t * .21));
}

// Eigenleben der Figuren. Das Ergebnis enthält in .w die zusätzliche Helligkeit.
vec4 lebe(vec4 q, float art) {
  vec3 p = q.xyz;
  float w = q.w, hell = 0.;
  if (art == 1.) {
    p.z += (.16 * sin(p.x * 4. - t * 1.7 + p.y) + .07 * sin(p.x * 9. - t * 2.6)) * w;
    p.x += .05 * sin(t * 1.1 + p.y * 2.) * w;
  } else if (art == 2. && w > .5) {
    vec2 nabe = w < 1.5 ? ${naben[0]} : w < 2.5 ? ${naben[1]} : ${naben[2]};
    p.xy = nabe + dreh(p.xy - nabe, -t * (.55 + w * .22));
  } else if (art == 3. && w > .5) {
    float d = fract(w - 1. - t * .22);
    hell = 2.6 * exp(-40. * min(d, 1. - d) * min(d, 1. - d) * 6.) - .15;
  } else if (art == 4. && w > .5) {
    hell = mix(-1., .5, step(.5, fract(t * .8)));
  } else if (art == 5. && w > .5) {
    p.xy = dreh(p.xy, sin(t * .5) * .55);
  } else if (art == 6.) {
    float d = p.y - (mod(t * .7, 6.) - 2.2);
    hell = 1.3 * exp(-d * d * 14.);
  }
  return vec4(p, hell);
}

void main() {
  // Jeder Punkt startet etwas versetzt, dadurch löst sich die Figur nach und nach auf.
  float k = smoothstep(0., 1., clamp(m * 1.6 - z.x * .6, 0., 1.));
  vec4 la = lebe(a, artA), lb = lebe(b, artB);
  vec3 p1 = drehX(nA - maus.y * .12) * drehY(wA + maus.x * .18) * la.xyz * sA;
  vec3 p2 = drehX(nB - maus.y * .12) * drehY(wB + maus.x * .18) * lb.xyz * sB;
  p1.xy += oA;
  p2.xy += oB;
  float mitte = sin(k * 3.14159);
  vec3 p = mix(p1, p2, k);
  p += wirbel(p * 1.1 + z.y * 2.) * mitte * (.35 + .55 * z.z);
  p += wirbel(p * 3. + z.x * 6.) * .011 * ruhe;

  // Explosion nach einem Klick: Punkte fliegen vom Klick weg und kommen zurück.
  vec2 weg = p.xy - knallOrt;
  float naehe = exp(-dot(weg, weg) * .55);
  p += normalize(vec3(weg, z.y - .5) + 1e-4) * knall * naehe * (.5 + 1.9 * z.z);
  p += wirbel(p * 2. + z.x * 9.) * knall * naehe * .28;

  float tiefe = 4.6 - p.z;
  vec2 s = p.xy * 2.05 / tiefe / vec2(seite, 1.);
  vec2 ab = (s - maus) * vec2(seite, 1.);
  s += normalize(ab + 1e-4) / vec2(seite, 1.) * .085 * exp(-dot(ab, ab) * 26.) * nah;
  gl_Position = vec4(s, 0., tiefe > .3 ? 1. : -1.);

  float fern = clamp((tiefe - 2.6) / 4.2, 0., 1.);
  float gross = step(.985, z.w);
  gl_PointSize = px * (mix(2.7, 1.3, fern) + gross * 3.4) * (1. + mitte * .3);
  float funkeln = .72 + .28 * sin(t * (.6 + z.y * 1.8) + z.x * 40.);
  float hell = max(0., 1. + mix(la.w, lb.w, k));
  farbe = vec4(mix(mix(fA, fB, k), vec3(1., .97, .92), z.z * .55),
               mix(1., .2, fern) * funkeln * (1. + gross * .6) * hell);
}`;

/** Läuft einmal pro Bildpunkt und macht aus jedem Quadrat einen weichen, runden Lichtpunkt. */
export const farbShader = `
precision mediump float;
varying vec4 farbe;
void main() {
  float d = length(gl_PointCoord - .5);
  gl_FragColor = vec4(farbe.rgb * farbe.a * smoothstep(.5, .08, d), 1.);
}`;
