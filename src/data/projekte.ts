import type { Figur } from "@/buehne/formen";

export type Status = "fertig" | "in-arbeit" | "geplant";

export type Projekt = {
  slug: string;
  name: string;
  /** Ein Satz für die Übersicht. */
  kurz: string;
  /** Absätze für die Projektseite. Bei geplanten Projekten leer. */
  beschreibung: string[];
  technik: string[];
  status: Status;
  /** Figur, zu der sich die Partikel formen. */
  figur: Figur;
  /** Name mit | an erlaubten Trennstellen, für große Überschriften. */
  trennung?: string;
  /** Bekommt auf der Startseite einen eigenen Abschnitt mit Figur. */
  rundgang?: boolean;
  repoUrl?: string;
  /** Adresse der Live-Demo, wird auf der Projektseite eingebettet. */
  demoUrl?: string;
};

export const projekte: Projekt[] = [
  {
    slug: "portfolio-hub",
    name: "Portfolio-Hub",
    figur: "knoten",
    kurz: "Diese Webseite: Sie sammelt alle Projekte und führt ihre Demos direkt im Browser aus.",
    beschreibung: [
      "Der Hub zeigt alle Projekte an einem Ort. Jedes Projekt liegt in einem eigenen Repository und bringt seine eigene Demo mit, der Hub bettet sie nur ein. So bleibt jedes Projekt für sich lauffähig.",
      "Alle Seiten entstehen beim Bauen als fertiges HTML. Es gibt keinen eigenen Server und keine Datenbank. Neue Projekte kommen über einen Eintrag in einer einzigen Datei dazu.",
      "Die Figuren bestehen aus bis zu 64.000 Lichtpunkten. Ihre Bewegung berechnet die Grafikkarte mit selbst geschriebenen Shadern, ganz ohne 3D-Bibliothek.",
    ],
    technik: ["Next.js", "TypeScript", "WebGL"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/portfolio-hub",
  },
  {
    slug: "glbes",
    name: "GLBES",
    figur: "planet",
    rundgang: true,
    kurz: "Vom Globus mitten ins echte Wetter von 420 lebendigen Städten fliegen.",
    beschreibung: [
      "Andere zeigen dir das Wetter als Zahl. Hier stehst du mittendrin: in 420 eigens gestalteten Städten, in denen das echte Wetter das Leben verändert. Bei Regen gehen Schirme auf, bei Kälte kommen Mäntel und Mützen, und nachts leuchten die Laternen.",
      "Städte, Menschen und Globus entstehen live auf der Grafikkarte, ohne Fotos und ohne fertige 3D-Modelle. Dazu kommen Vorhersagen für sieben Tage, amtliche Warnungen für Deutschland und zwölf Sprachen.",
      "Es gibt keinen eigenen Server und keine laufenden Kosten für den Betrieb. Ein Skript holt alle drei Stunden Vorhersagen und Weltkarten und legt sie als Dateien ab. Automatische Tests prüfen jede Änderung, bevor sie online geht.",
    ],
    technik: ["TypeScript", "Three.js", "GitHub Actions"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/wetterglobus",
    demoUrl: "https://www.glbes.com/",
  },
  {
    slug: "physiksimulation",
    name: "Physiksimulation",
    figur: "stoff",
    rundgang: true,
    trennung: "Physik|simulation",
    kurz: "Ein Tuch zerschneiden, Wasserbahnen bauen und Kugeln wirbeln lassen.",
    beschreibung: [
      "Drei Welten zum Anfassen: ein Tuch, das im Wind weht und reißen kann, eine Flüssigkeit und Kugeln, die voneinander abprallen. Mit Eimer, Wänden und Rädern entstehen eigene Wasserbahnen, durch die ein Fluss oder ein Tsunami läuft. Schwerkraft, Wind und Zähigkeit lassen sich live verstellen.",
      "Die Physik ist selbst geschrieben, ohne fertige Bibliothek. Ein Raster findet benachbarte Teilchen schnell genug, um Tausende davon in Echtzeit zu berechnen.",
      "Automatische Tests prüfen, ob die Physik stimmt, zum Beispiel ob Energie und Schwung bei Zusammenstößen erhalten bleiben.",
    ],
    technik: ["TypeScript", "WebGL"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/physiksimulation",
    demoUrl: "https://ege2905.github.io/physiksimulation/",
  },
  {
    slug: "schach-ki",
    name: "Schach-KI",
    figur: "koenig",
    rundgang: true,
    kurz: "Gegen eine eigene KI spielen, ihr beim Denken zusehen und die Partie analysieren.",
    beschreibung: [
      "Schach gegen eine selbst geschriebene KI mit fünf Spielstärken. Pfeile auf dem Brett zeigen live, welche Züge sie gerade prüft und wie viel Arbeit sie in jeden steckt.",
      "Nach der Partie folgt eine Analyse: Eine Kurve zeigt, wer wann besser stand, jeder Zug bekommt eine Note und einen Kommentar. Der beste Ablauf lässt sich auf dem Brett abspielen.",
      "Regeln, Suche und Bewertung kommen ohne Schachbibliothek aus. Die Suche lässt aussichtslose Äste weg und braucht dadurch für vier Halbzüge rund 7.700 statt 3,2 Millionen Stellungen. Tests vergleichen die Regeln mit bekannten Zugzahlen.",
    ],
    technik: ["TypeScript", "Web Worker"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/schach-ki",
    demoUrl: "https://ege2905.github.io/schach-ki/",
  },
  {
    slug: "energie-dashboard",
    name: "Strom-Globus",
    figur: "wind",
    rundgang: true,
    kurz: "Ein Globus aus Licht zeigt, woraus 205 Länder und Gebiete ihren Strom machen, mit Flug in 194 Hauptstädte.",
    beschreibung: [
      "Jedes Land leuchtet je nachdem, wie viel Strom dort ohne Kohle, Öl und Gas entsteht: von Orange für fast nichts bis Türkis für fast alles. Ein Klick zeigt den Strommix und den Stand der Daten, eine Suche führt direkt zu jedem Land.",
      "Vom Globus aus fliegt man durch die Wolken in 194 Hauptstädte. Neben jeder stehen die Kraftwerke, die zum Strommix des Landes passen: Staudämme in Oslo, Kühltürme in Paris, viele Windräder in Kopenhagen. Sie stehen für das ganze Land, nicht für echte Standorte.",
      "Für Deutschland gibt es zusätzlich eine eigene Seite. Beim Scrollen fliegt man aus den Wolken zu einem Windrad, über ein Solarfeld und bis zum Strommix, auf Wunsch Stunde für Stunde. Die echten Daten steuern dabei Wind, Sonne, Wolken und Regen in der Landschaft.",
      "Es gibt keinen eigenen Server. Ein Skript holt Daten von Ember, der Bundesnetzagentur und Open-Meteo, prüft sie und legt sie als Dateien zur Seite. Globus, Städte, Landschaft und Diagramme sind selbst geschrieben, ohne Diagrammbibliothek und ohne fertige 3D-Modelle.",
    ],
    technik: ["TypeScript", "Three.js", "GitHub Actions"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/energie-dashboard",
    demoUrl: "https://ege2905.github.io/energie-dashboard/",
  },
  {
    slug: "neuronales-netz",
    name: "Neuronales Netz",
    figur: "netz",
    rundgang: true,
    kurz: "Eine Ziffer zeichnen und zusehen, wie ein selbst geschriebenes Netz sie erkennt.",
    beschreibung: [
      "Du zeichnest eine Ziffer auf ein Blatt, und das Netz erkennt sie schon beim Zeichnen. Man sieht, wie die Zeichnung als Licht durch die Schichten läuft und wonach jedes der 128 Neuronen in der ersten Schicht sucht. Auf Nachfrage färbt sich die Tinte: Rot spricht für eine Ziffer, Blau dagegen.",
      "Sieben Lernstände zeigen, wie aus zufälligem Raten Erkennen wird. Ein Handschrifttest misst, wie gut das Netz die eigene Schrift liest.",
      "Trainiert wurde in Python nur mit NumPy, die Erkennung läuft direkt im Browser. Ein Test vergleicht die Rückwärtsrechnung mit nachgemessenen Werten. Auf dem Tablet gezeichnete Ziffern von 14 fremden Personen erkennt das Netz zu 97,4 %, eingescannte aus dem MNIST-Datensatz zu 98,5 %.",
    ],
    technik: ["Python", "NumPy", "TypeScript"],
    status: "fertig",
    repoUrl: "https://github.com/Ege2905/neuronales-netz",
    demoUrl: "https://ege2905.github.io/neuronales-netz/",
  },
  {
    slug: "programmiersprache",
    name: "Programmiersprache",
    figur: "klammern",
    rundgang: true,
    trennung: "Programmier|sprache",
    kurz: "Eine kleine eigene Sprache mit Online-Editor und Kommandozeilen-Programm.",
    beschreibung: [],
    technik: ["TypeScript", "npm"],
    status: "geplant",
  },
  {
    slug: "routenoptimierer",
    name: "Routenoptimierer",
    figur: "globus",
    rundgang: true,
    trennung: "Routen|optimierer",
    kurz: "Mehrere Algorithmen suchen auf einer Karte um die Wette die kürzeste Route.",
    beschreibung: [],
    technik: ["TypeScript", "MapLibre"],
    status: "geplant",
  },
  {
    slug: "cinematic-website",
    name: "Cinematic Website",
    figur: "blende",
    kurz: "Eine Geschichte zum Scrollen über ein erfundenes Produkt.",
    beschreibung: [],
    technik: ["Next.js", "GSAP", "Three.js"],
    status: "geplant",
  },
  {
    slug: "whiteboard",
    name: "Echtzeit-Whiteboard",
    figur: "skizze",
    kurz: "Zu mehreren gleichzeitig auf einer Fläche zeichnen.",
    beschreibung: [],
    technik: ["TypeScript", "Supabase"],
    status: "geplant",
  },
  {
    slug: "unity-spiel",
    name: "Unity-Spiel",
    figur: "gamepad",
    kurz: "Ein kleines, fertiges Spiel, das im Browser läuft.",
    beschreibung: [],
    technik: ["C#", "Unity"],
    status: "geplant",
  },
];
