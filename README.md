# Portfolio-Hub

Eine Webseite, die meine Projekte sammelt und ihre Demos direkt im Browser ausführt.

## Lokal starten

Du brauchst Node.js 22 oder neuer.

```sh
npm install
npm run dev
```

Danach läuft die Seite unter http://localhost:3000.

| Befehl | Zweck |
|---|---|
| `npm test` | Tests ausführen |
| `npm run lint` | Code auf typische Fehler prüfen |
| `npm run typecheck` | Typen prüfen |
| `npm run build` | Fertige Seite bauen |

## Projekt hinzufügen

Trage es in [`src/data/projekte.ts`](src/data/projekte.ts) ein. Mit dem Status `fertig` oder `in-arbeit` bekommt es automatisch eine eigene Seite. Mit `demoUrl` wird die Demo dort eingebettet.

Wie der Code funktioniert, steht in [`docs/ERKLAERUNG.md`](docs/ERKLAERUNG.md).

## Lizenz

MIT
