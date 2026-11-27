import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { SplitText } from "@/components/ui/SplitText";
import { founder } from "@/content/home";
import styles from "./Founder.module.css";

export function Founder({ withLink = true }: { withLink?: boolean }) {
  const [lead, ...rest] = founder.story;
  const last = rest.pop();
  return (
    <section className={styles.founder} id="about" aria-labelledby="founder-name">
      <span className={["wordmark", styles.ghost].join(" ")} aria-hidden="true" />
      <div className={["container", styles.grid].join(" ")}>
        <div className={styles.head}>
          <p className="eyebrow" data-reveal="">
            {founder.eyebrow}
          </p>
          <SplitText as="h2" id="founder-name" lines={[founder.name]} className={styles.name} />
          <p className={styles.role} data-reveal="" style={{ ["--d" as string]: 250 }}>
            {founder.role}
          </p>
        </div>

        <figure className={["reveal-media", styles.photo].join(" ")}>
          <div className={styles.drift} data-parallax="0.05">
            <Img id={founder.image} alt={founder.imageAlt} sizes="(min-width: 768px) 40vw, 55vw" />
          </div>
        </figure>

        <div className={styles.story}>
          <p className={styles.lead} data-reveal="">
            {lead}
          </p>
          {rest.map((p, i) => (
            <p key={p} className={styles.point} data-reveal="" style={{ ["--d" as string]: 120 * (i + 1) }}>
              {p}
            </p>
          ))}
          {last ? (
            <p className={styles.sign} data-reveal="" style={{ ["--d" as string]: 120 * (rest.length + 1) }}>
              {last}
            </p>
          ) : null}
          {withLink ? (
            <Link href="/about/" className={["link-line", styles.more].join(" ")} data-reveal="">
              Подробнее о компании
              <Icon name="arrow-e" width={16} height={16} />
            </Link>
          ) : null}
        </div>
      </div>
    </section>
  );
}
