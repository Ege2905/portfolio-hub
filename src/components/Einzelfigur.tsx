"use client";

import { useEffect, useRef } from "react";
import { starteBuehne } from "@/buehne/buehne";
import type { Figur } from "@/buehne/formen";

/** Partikel-Hintergrund mit einer einzigen Figur, für die Projektseiten. */
export function Einzelfigur({ figur, className }: { figur: Figur; className?: string }) {
  const leinwand = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = leinwand.current;
    if (!el) return;
    const buehne = starteBuehne({
      leinwand: el,
      // Der Kopf der Seite ist durchsichtig, alles darunter deckt die Figur zu.
      verdeckt: () => {
        const kopf = el.nextElementSibling;
        return !!kopf && kopf.getBoundingClientRect().bottom < window.innerHeight * 0.3;
      },
      szenen: [{ figur, x: 1.2 }],
      abschnitte: [],
    });
    return () => buehne?.beende();
  }, [figur]);

  return <canvas ref={leinwand} className={className} aria-hidden="true" />;
}
