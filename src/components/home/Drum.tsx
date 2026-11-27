import styles from "./Drum.module.css";

const STRIP = "01234567890123456789";

/**
 * Digits roll on a blurred drum once a parent gets `.is-in`.
 * Small numbers settle faster than big ones (duration grows with length).
 */
export function Drum({ value, index = 0 }: { value: string; index?: number }) {
  const digits = value.replace(/\D/g, "").length;
  const duration = 0.7 + Math.min(digits, 5) * 0.12;
  let di = 0;

  return (
    <span className={styles.drum} aria-label={value}>
      {[...value].map((ch, k) => {
        if (!/\d/.test(ch)) {
          return (
            <span key={k} className={styles.sep} aria-hidden="true">
              {ch === " " ? "\u2009" : ch}
            </span>
          );
        }
        const d = Number(ch);
        const delay = index * 0.12 + di++ * 0.06;
        return (
          <span key={k} className={styles.cell} aria-hidden="true">
            <span
              className={styles.strip}
              style={{
                ["--to" as string]: 10 + d,
                ["--dur" as string]: `${duration}s`,
                ["--delay" as string]: `${delay}s`,
              }}
            >
              {[...STRIP].map((n, j) => (
                <span key={j}>{n}</span>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}
