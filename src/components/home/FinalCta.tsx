import { RequestButton } from "@/components/request/RequestButton";
import { Icon } from "@/components/ui/Icon";
import { Img } from "@/components/ui/Img";
import { SplitText } from "@/components/ui/SplitText";
import { finalCta } from "@/content/home";
import { site } from "@/content/site";
import styles from "./FinalCta.module.css";

export function FinalCta({ index = "06" }: { index?: string }) {
  return (
    <section className={styles.ask} id="contact" aria-labelledby="ask-title">
      <div className={["container", styles.grid].join(" ")}>
        <div className={styles.copy}>
          <p className="eyebrow" data-reveal="">
            <span className="idx">({index})</span>
            {finalCta.eyebrow}
          </p>
          <SplitText as="h2" id="ask-title" lines={[finalCta.title]} className={styles.title} />
          <p className={styles.text} data-reveal="" style={{ ["--d" as string]: 200 }}>
            {finalCta.text}
          </p>
          <div className={styles.acts} data-reveal="" style={{ ["--d" as string]: 300 }}>
            <RequestButton className="btn btn-light">{finalCta.button}</RequestButton>
          </div>
          <ul className={styles.chips} data-reveal="" style={{ ["--d" as string]: 400 }}>
            <li>
              <a href={site.phone.href}>
                <Icon name="phone" />
                {site.phone.display}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`}>
                <Icon name="mail" />
                {site.email}
              </a>
            </li>
          </ul>
        </div>
        <figure className={["reveal-media", styles.photo].join(" ")}>
          <div className={styles.drift} data-parallax="0.08">
            <Img id={finalCta.image} alt={finalCta.imageAlt} sizes="(min-width: 1024px) 55vw, 100vw" />
          </div>
          <figcaption className={styles.caption}>{finalCta.caption}</figcaption>
        </figure>
      </div>
    </section>
  );
}
