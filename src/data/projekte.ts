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
  repoUrl?: string;
  /** Adresse der Live-Demo, wird auf der Projektseite eingebettet. */
  demoUrl?: string;
};

export const projekte: Projekt[] = [
  {
    slug: "portfolio-hub",
    name: "Portfolio-Hub",
    kurz: "Diese Webseite: Sie sammelt alle Projekte und führt ihre Demos direkt im Browser aus.",
    beschreibung: [
      "Der Hub zeigt alle Projekte an einem Ort. Jedes Projekt liegt in einem eigenen Repository und bringt seine eigene Demo mit, der Hub bettet sie nur ein. So bleibt jedes Projekt für sich lauffähig.",
      "Alle Seiten entstehen beim Bauen als fertiges HTML. Es gibt keinen eigenen Server und keine Datenbank. Neue Projekte kommen über einen Eintrag in einer einzigen Datei dazu.",
      "Die Buchstaben auf der Startseite hängen an simulierten Federn. Sie weichen dem Mauszeiger aus und schwingen zurück.",
    ],
    technik: ["Next.js", "React", "TypeScript"],
    status: "in-arbeit",
    repoUrl: "https://github.com/Ege2905/portfolio-hub",
  },
  {
    slug: "physiksimulation",
    name: "Physiksimulation",
    kurz: "Partikel, Stoff und Flüssigkeit live mit Reglern steuern.",
    beschreibung: [],
    technik: ["TypeScript", "WebGL"],
    status: "geplant",
  },
  {
    slug: "schach-ki",
    name: "Schach-KI",
    kurz: "Gegen den Computer spielen und sehen, welche Züge er durchrechnet.",
    beschreibung: [],
    technik: ["TypeScript", "Web Worker"],
    status: "geplant",
  },
  {
    slug: "energie-dashboard",
    name: "Energie- und Wetter-Dashboard",
    kurz: "Wie Wind und Sonne den deutschen Strommix verändern, mit offenen Daten.",
    beschreibung: [],
    technik: ["TypeScript", "GitHub Actions"],
    status: "geplant",
  },
  {
    slug: "neuronales-netz",
    name: "Neuronales Netz",
    kurz: "Eine Ziffer zeichnen und erkennen lassen, ohne fertige KI-Bibliothek.",
    beschreibung: [],
    technik: ["Python", "NumPy", "TypeScript"],
    status: "geplant",
  },
  {
    slug: "programmiersprache",
    name: "Programmiersprache",
    kurz: "Eine kleine eigene Sprache mit Online-Editor und Kommandozeilen-Programm.",
    beschreibung: [],
    technik: ["TypeScript", "npm"],
    status: "geplant",
  },
  {
    slug: "routenoptimierer",
    name: "Routenoptimierer",
    kurz: "Mehrere Algorithmen suchen auf einer Karte um die Wette die kürzeste Route.",
    beschreibung: [],
    technik: ["TypeScript", "MapLibre"],
    status: "geplant",
  },
  {
    slug: "cinematic-website",
    name: "Cinematic Website",
    kurz: "Eine Geschichte zum Scrollen über ein erfundenes Produkt.",
    beschreibung: [],
    technik: ["Next.js", "GSAP", "Three.js"],
    status: "geplant",
  },
  {
    slug: "whiteboard",
    name: "Echtzeit-Whiteboard",
    kurz: "Zu mehreren gleichzeitig auf einer Fläche zeichnen.",
    beschreibung: [],
    technik: ["TypeScript", "Supabase"],
    status: "geplant",
  },
  {
    slug: "unity-spiel",
    name: "Unity-Spiel",
    kurz: "Ein kleines, fertiges Spiel, das im Browser läuft.",
    beschreibung: [],
    technik: ["C#", "Unity"],
    status: "geplant",
  },
];
