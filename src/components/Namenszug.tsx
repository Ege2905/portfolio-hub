import styles from "./Namenszug.module.css";

/** Großer Name, dessen Buchstaben nacheinander hochfahren. Vorgelesen wird er als ein Wort. */
export function Namenszug({ name }: { name: string }) {
  const woerter = name.split(" ");
  return (
    <h1 className={styles.name} aria-label={name}>
      {woerter.map((wort, w) => {
        const davor = woerter.slice(0, w).join("").length;
        return (
          <span key={w} className={styles.wort} aria-hidden="true">
            {[...wort].map((zeichen, i) => (
              <span key={i} className={styles.maske}>
                <span style={{ animationDelay: `${0.25 + (davor + i) * 0.07}s` }}>{zeichen}</span>
              </span>
            ))}
          </span>
        );
      })}
    </h1>
  );
}
