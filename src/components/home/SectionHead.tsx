import type { ReactNode } from "react";
import { SplitText } from "@/components/ui/SplitText";
import styles from "./SectionHead.module.css";

type SectionHeadProps = {
  index?: string;
  eyebrow?: string;
  title: string;
  id: string;
  lead?: string;
  aside?: ReactNode;
};

/** «(01) Наши услуги» heading row used across the home page. */
export function SectionHead({ index, eyebrow, title, id, lead, aside }: SectionHeadProps) {
  return (
    <header className={styles.head}>
      <div>
        {index || eyebrow ? (
          <p className="eyebrow" data-reveal="">
            {index ? <span className="idx">({index})</span> : null}
            {eyebrow}
          </p>
        ) : null}
        <SplitText as="h2" id={id} lines={[title]} className={styles.title} />
        {lead ? (
          <p className={["lead", styles.lead].join(" ")} data-reveal="" style={{ ["--d" as string]: 200 }}>
            {lead}
          </p>
        ) : null}
      </div>
      {aside ? (
        <div className={styles.aside} data-reveal="" style={{ ["--d" as string]: 250 }}>
          {aside}
        </div>
      ) : null}
    </header>
  );
}
