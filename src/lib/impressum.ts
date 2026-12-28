/**
 * Macht aus der Umgebungsvariable `IMPRESSUM_ANSCHRIFT` die Zeilen der Anschrift, getrennt durch Umbruch oder Komma.
 * Fehlt sie, kommt `undefined` heraus. Die Fehlermeldung nennt den Inhalt nicht, denn Bauprotokolle sind nicht für Adressen da.
 */
export function anschriftZeilen(roh: string | undefined): string[] | undefined {
  if (!roh?.trim()) return undefined;
  const zeilen = roh.split(/[\n,]/).map((zeile) => zeile.trim()).filter(Boolean);
  if (zeilen.length < 2) throw new Error("IMPRESSUM_ANSCHRIFT braucht Straße und Ort, getrennt durch ein Komma.");
  return zeilen;
}

/** Die Anschrift steht nur in den Einstellungen bei Vercel, nicht im öffentlichen Code. Nur beim Bauen aufrufen, nie im Browser. */
export const anschrift = () => anschriftZeilen(process.env.IMPRESSUM_ANSCHRIFT);
