import { RequestButton } from "@/components/request/RequestButton";
import { midCta } from "@/content/home";
import styles from "./MidCta.module.css";

export function MidCta() {
  return (
    <section className={styles.wrap} aria-labelledby="mid-cta-title">
      <div className="container">
        <div className={styles.band} data-reveal="">
          <div>
            <h2 className={styles.title} id="mid-cta-title">
              {midCta.title}
            </h2>
            <p className={styles.text}>{midCta.text}</p>
          </div>
          <RequestButton>{midCta.button}</RequestButton>
        </div>
      </div>
    </section>
  );
}
