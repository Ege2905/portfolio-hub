"use client";

import { useEffect, useRef } from "react";
import { abstossung, istRuhig, ruhend, schritt } from "@/lib/feder";
import styles from "./Namenszug.module.css";

const DT = 1 / 120;
const STAERKE = 16000;

export function Namenszug({ name }: { name: string }) {
  const wurzel = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const h1 = wurzel.current;
    if (!h1 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const buchstaben = Array.from(h1.querySelectorAll<HTMLElement>("[data-buchstabe]"));
    // Ein kleiner Stoß beim Laden zeigt, dass die Buchstaben beweglich sind.
    const koerper = buchstaben.map((_, i) => ({
      ...ruhend(),
      vy: -260 - (i % 3) * 90,
      vWinkel: i % 2 ? 90 : -90,
    }));
    let mitten: { x: number; y: number }[] = [];
    let zeiger: { x: number; y: number } | null = null;
    let bild = 0;
    let zuletzt = 0;
    let rest = 0;

    // offsetLeft/offsetTop ignorieren die Verschiebung durch transform, liefern also die Ruhelage.
    const vermessen = () => {
      mitten = buchstaben.map((b) => ({
        x: b.offsetLeft + b.offsetWidth / 2,
        y: b.offsetTop + b.offsetHeight / 2,
      }));
    };

    const zeichne = (jetzt: number) => {
      rest += Math.min((jetzt - zuletzt) / 1000, 0.05);
      zuletzt = jetzt;
      const radius = Math.max(90, (buchstaben[0]?.offsetHeight ?? 0) * 0.8);
      while (rest >= DT) {
        koerper.forEach((k, i) => {
          const kraft = zeiger
            ? abstossung(mitten[i].x + k.x - zeiger.x, mitten[i].y + k.y - zeiger.y, radius, STAERKE)
            : { x: 0, y: 0 };
          koerper[i] = schritt(k, kraft, DT);
        });
        rest -= DT;
      }
      buchstaben.forEach((b, i) => {
        const k = koerper[i];
        b.style.transform = `translate(${k.x.toFixed(2)}px, ${k.y.toFixed(2)}px) rotate(${k.winkel.toFixed(2)}deg)`;
      });
      if (zeiger || !koerper.every(istRuhig)) {
        bild = requestAnimationFrame(zeichne);
      } else {
        buchstaben.forEach((b) => (b.style.transform = ""));
        bild = 0;
      }
    };

    const starte = () => {
      if (bild) return;
      zuletzt = performance.now();
      rest = 0;
      bild = requestAnimationFrame(zeichne);
    };
    const bewegt = (e: PointerEvent) => {
      const kasten = h1.getBoundingClientRect();
      zeiger = { x: e.clientX - kasten.left, y: e.clientY - kasten.top };
      starte();
    };
    const weg = () => {
      zeiger = null;
    };

    vermessen();
    const beobachter = new ResizeObserver(vermessen);
    beobachter.observe(h1);
    h1.addEventListener("pointermove", bewegt);
    h1.addEventListener("pointerdown", bewegt);
    h1.addEventListener("pointerleave", weg);
    h1.addEventListener("pointercancel", weg);
    starte();

    return () => {
      cancelAnimationFrame(bild);
      beobachter.disconnect();
      h1.removeEventListener("pointermove", bewegt);
      h1.removeEventListener("pointerdown", bewegt);
      h1.removeEventListener("pointerleave", weg);
      h1.removeEventListener("pointercancel", weg);
    };
  }, []);

  return (
    <h1 ref={wurzel} className={styles.name}>
      <span className="nur-vorlesen">{name}</span>
      <span aria-hidden="true">
        {name.split(" ").map((wort, w) => (
          <span key={w} className={styles.wort}>
            {Array.from(wort).map((zeichen, i) => (
              <span key={i} data-buchstabe className={styles.buchstabe}>
                {zeichen}
              </span>
            ))}
          </span>
        ))}
      </span>
    </h1>
  );
}
