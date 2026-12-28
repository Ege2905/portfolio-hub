# So funktioniert der Portfolio-Hub

## Kurz gesagt

Der Hub ist eine Webseite aus fertig gebauten HTML-Seiten. Im Hintergrund schweben bis zu 64.000 Lichtpunkte, die beim Scrollen für jedes Projekt eine neue 3D-Figur bilden. Jedes Projekt hat ein eigenes Repository, und der Hub bettet dessen Demo in einem `iframe` ein, also einer Seite in der Seite.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `src/data/profil.ts` | Name, E-Mail, GitHub und LinkedIn |
| `src/data/projekte.ts` | Alle Projekte als Liste, jedes mit seiner Figur |
| `src/lib/projekte.ts` | Filtert die Liste, zum Beispiel: Wer hat eine Seite? |
| `src/buehne/formen.ts` | Beschreibt die Figuren als Punktwolken |
| `src/buehne/einstellungen.ts` | Größe, Farbe und Bewegungsart jeder Figur |
| `src/buehne/shader.ts` | Bewegt die Punkte auf der Grafikkarte |
| `src/buehne/ablauf.ts` | Rechnet Scrollposition in Szenen um |
| `src/buehne/buehne.ts` | Verbindet alles mit Maus, Scrollen und Bildschirm |
| `src/components/Rundgang.tsx` | Startseite mit Texten, Menü und Projektliste |
| `src/components/Demo.tsx` | Startet eine eingebettete Demo per Klick |
| `src/app/projekte/[slug]/page.tsx` | Vorlage für jede Projektseite |
| `src/app/datenschutz/page.tsx` | Datenschutzseite |
| `src/app/impressum/page.tsx` | Impressum, die Anschrift kommt aus Vercel |

`[slug]` ist ein Platzhalter. Aus `/projekte/schach-ki` wird der Slug `schach-ki`, und die Vorlage sucht das passende Projekt in der Liste.

## Die Partikel

### 1. Eine Figur ist eine Punktwolke

Jede Figur ist eine kleine Funktion, die einen zufälligen Punkt auf ihrer Oberfläche liefert. Ruft man sie 64.000-mal auf, erkennt man die Form. Der Schachkönig zum Beispiel ist nur ein Umriss aus 20 Zahlenpaaren, der um eine Achse gedreht wird.

Zu jedem Punkt gehört neben x, y und z eine vierte Zahl `w`. Sie sagt, wie sich der Punkt bewegen soll. Beim Windrad steht dort, zu welchem Rad ein Flügel gehört, beim neuronalen Netz, wie weit das Signal bis zu dieser Stelle braucht.

### 2. Die Grafikkarte bewegt die Punkte

Ein Shader ist ein kleines Programm, das auf der Grafikkarte läuft, und zwar für alle Punkte gleichzeitig. Der Hauptprozessor übergibt pro Bild nur ein paar Werte: Zeit, Mausposition und wie weit die Verwandlung ist.

### 3. Die Verwandlung

Der Shader kennt für jeden Punkt den Platz in der alten und in der neuen Figur. Der Wert `m` läuft von 0 bis 1 und mischt beide Plätze. Damit es lebendig aussieht, starten die Punkte leicht versetzt und werden unterwegs verwirbelt.

### 4. Scrollen steuert den Ablauf

`szeneBei` macht aus der Scrollposition eine Kommazahl. 2,0 heißt: Szene 2 steht still. 2,5 heißt: halb auf dem Weg zu Szene 3. Dieselbe Zahl blendet auch die Texte ein und aus.

### 5. Mitspielen

- Die Punkte weichen dem Mauszeiger aus.
- Ziehen dreht die Figur.
- Ein Klick sprengt sie auseinander, danach setzt sie sich wieder zusammen.
- In der Projektliste zeigt jeder Eintrag seine Figur.

## Entscheidungen

- **WebGL ohne 3D-Bibliothek:** Es werden nur Punkte gezeichnet. Eine Bibliothek wie Three.js würde die Seite größer machen, ohne viel Arbeit abzunehmen.
- **Fester Startwert für den Zufall:** Die Figuren sehen bei jedem Besuch gleich aus und lassen sich testen.
- **Anpassung an langsame Geräte:** Handys bekommen 22.000 Punkte. Braucht ein Bild im Schnitt länger als 26 Millisekunden, sinken Punktzahl und Auflösung.
- **Pause, wenn verdeckt:** Auf der Projektseite stoppt die Figur, sobald der Inhalt sie zudeckt. So hat die Demo die ganze Rechenleistung.
- **Weniger Bewegung:** Wer das im Betriebssystem eingestellt hat, sieht ruhige Figuren ohne Flug und Wirbel.
- **Ohne WebGL benutzbar:** Alle Texte und Links sind normales HTML. Fehlt WebGL, bleibt nur der Hintergrund dunkel.
- **Eine Datendatei statt Datenbank:** Es gibt nur wenige Projekte, und nur ich ändere sie.
- **Demos per `iframe`, erst auf Klick:** Projekte bleiben unabhängig, und die Projektseite öffnet schnell.
- **Schriften mitliefern:** Der Browser der Besucher fragt nichts bei Google an.
- **Anschrift nicht im Code:** Der Code ist öffentlich, und Git vergisst nichts. Deshalb liegt die Anschrift als Umgebungsvariable `IMPRESSUM_ANSCHRIFT` bei Vercel, zum Beispiel `Musterweg 1, 12345 Musterstadt`. Beim Bauen kommt sie ins Impressum. Fehlt sie, gibt es weder die Seite noch Links dorthin. Nach einer Änderung muss Vercel neu bauen.
- **Hosting bei Vercel:** Jeder Push auf `main` baut und veröffentlicht die Seite automatisch. Der Gratis-Tarif reicht dafür.

## Mögliche Fragen im Gespräch

**Warum läuft das mit 64.000 Punkten flüssig?**
Die Grafikkarte berechnet viele Punkte gleichzeitig. Die Punktwolken werden einmal übertragen und bleiben dort liegen. Pro Bild ändern sich nur wenige Werte.

**Was macht `"use client"`?**
Komponenten laufen in Next.js zunächst nur beim Bauen oder auf dem Server. Mit `"use client"` läuft ihr Code auch im Browser. Das ist nötig, sobald sie auf Maus oder Klicks reagieren.

**Warum hängt die Bewegung nicht von der Bildrate ab?**
`annaehern` rechnet mit der vergangenen Zeit statt mit der Zahl der Bilder. Nach einer Sekunde ist die Figur auf einem 30-Hertz- und einem 144-Hertz-Bildschirm gleich weit. Ein Test prüft genau das.

**Was prüfen die Tests?**
Ob alle Figuren gültige Punkte liefern, ob das Scrollen die richtige Szene trifft, ob Verwandlungen nicht springen und ob die Projektdaten vollständig sind.

## Zum Üben

1. Ändere in `einstellungen.ts` die Farbe einer Figur.
2. Mach den Schachkönig dicker, indem du Zahlen in `PROFIL` in `formen.ts` änderst.
3. Tausche in `projekte.ts` die `figur` zweier Projekte.
