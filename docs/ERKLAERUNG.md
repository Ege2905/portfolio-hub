# So funktioniert der Portfolio-Hub

## In zwei Sätzen

Der Hub ist eine Webseite aus fertig gebauten HTML-Seiten, die alle Projekte auflistet. Jedes Projekt hat ein eigenes Repository, und der Hub bettet dessen Demo in einem `iframe` ein, also einer Seite in der Seite.

## Aufbau

| Datei | Aufgabe |
|---|---|
| `src/data/profil.ts` | Name und GitHub-Link |
| `src/data/projekte.ts` | Alle Projekte als Liste |
| `src/lib/projekte.ts` | Filtert die Liste: Wer hat eine Seite, wer ist nur geplant? |
| `src/lib/feder.ts` | Physik der beweglichen Buchstaben |
| `src/components/Namenszug.tsx` | Verbindet die Physik mit Maus und Bildschirm |
| `src/components/Demo.tsx` | Startet eine eingebettete Demo per Klick |
| `src/app/page.tsx` | Startseite |
| `src/app/projekte/[slug]/page.tsx` | Vorlage für jede Projektseite |

`[slug]` ist ein Platzhalter. Aus `/projekte/schach-ki` wird der Slug `schach-ki`, und die Vorlage sucht das passende Projekt in der Liste.

## Was beim Bauen passiert

1. `npm run build` ruft `generateStaticParams` auf. Die Funktion nennt alle Projekte, die eine Seite bekommen.
2. Next.js erzeugt für jedes eine fertige HTML-Datei.
3. Besucher bekommen diese Dateien. Im Browser läuft nur noch JavaScript für die Buchstaben und den Demo-Knopf.

## Die Buchstaben

Jeder Buchstabe hängt an einer unsichtbaren Feder. In jedem Zeitschritt wirken bis zu drei Kräfte:

- **Feder:** zieht zur Ruhelage zurück, je weiter weg, desto stärker
- **Dämpfung:** bremst, damit die Bewegung aufhört
- **Zeiger:** drückt Buchstaben in der Nähe weg

Aus der Kraft wird eine Geschwindigkeit, aus der Geschwindigkeit eine neue Position. Gerechnet wird immer in Schritten von 1/120 Sekunde. So sieht die Bewegung auf langsamen und schnellen Bildschirmen gleich aus. Sind alle Buchstaben ruhig, stoppt die Schleife und verbraucht keine Leistung mehr.

Wer im Betriebssystem weniger Bewegung eingestellt hat, sieht den Namen ohne Animation.

## Entscheidungen

- **Eine Datendatei statt Datenbank:** Es gibt nur wenige Projekte, und nur ich ändere sie. Eine Datenbank wäre zusätzlicher Aufwand ohne Nutzen.
- **Demos per `iframe`:** Die Projekte bleiben unabhängig. Ein Fehler in einer Demo legt den Hub nicht lahm.
- **Demo erst auf Klick laden:** Die Projektseite öffnet schnell, auch wenn die Demo groß ist.
- **Schriften mitliefern:** Sie werden beim Bauen heruntergeladen. Der Browser der Besucher fragt nichts bei Google an.

## Mögliche Fragen im Gespräch

**Warum Next.js und nicht reines HTML?**
Alle Projektseiten nutzen dieselbe Vorlage. Next.js erzeugt daraus fertige Seiten, und ich pflege die Inhalte an einer Stelle.

**Was macht `"use client"`?**
Komponenten laufen in Next.js zunächst nur beim Bauen oder auf dem Server. Mit `"use client"` läuft ihr Code auch im Browser. Das ist nötig, sobald sie auf Maus oder Klicks reagieren.

**Warum ein fester Zeitschritt?**
Würde man die Zeit seit dem letzten Bild direkt verwenden, hinge das Verhalten von der Bildrate ab. Bei großen Schritten kann sich eine Feder sogar aufschaukeln.

**Was prüfen die Tests?**
Ob die Federn zur Ruhe kommen und sich nicht aufschaukeln, ob die Projektdaten vollständig sind und ob geplante Projekte keine Seite bekommen.

## Zum Üben

1. Ändere `STEIFIGKEIT` und `DAEMPFUNG` in `feder.ts` und beobachte den Unterschied.
2. Trage ein Testprojekt in `projekte.ts` ein und öffne seine Seite.
3. Ändere die Farbe `--blau` in `globals.css`.
