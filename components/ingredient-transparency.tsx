import Image from "next/image";
import Reveal from "@/components/reveal";
import styles from "./ingredient-transparency.module.css";

export default function IngredientTransparency() {
  return (
    <section className={styles.section}>
      <div className={`${styles.inner} section-wrap`}>
        <Reveal className={styles.copy}>
          <span className="eyebrow">Ingredient transparency</span>
          <h2 className="display-heading">
            Details,
            <br />
            <span>kept honest.</span>
          </h2>
          <p>
            The product names are Chicken Strips and Chicken Cubes. A complete,
            verified ingredient list and sourcing details have not been
            provided, so we make no additional ingredient or sourcing claims.
          </p>
          <p>
            Confirmed preparation: freshly cooked, then dehydrated, with no
            added preservatives. More details will be shared when verified.
          </p>
          <div className={styles.process} aria-label="Preparation steps">
            <div className={`${styles.step} ${styles.stepOne}`}>
              <span>01</span>
              <strong>Freshly cooked</strong>
            </div>
            <span className={styles.arrow} aria-hidden="true">
              →
            </span>
            <div className={`${styles.step} ${styles.stepTwo}`}>
              <span>02</span>
              <strong>Dehydrated</strong>
            </div>
            <span className={styles.note}>No added preservatives</span>
          </div>
        </Reveal>

        <Reveal className={styles.photoCard} delay={0.1}>
          <Image
            src="/assets/images/story-kitchen-dog.png"
            alt="Dog sitting in a warm sunlit kitchen beside fresh ingredients"
            width={1000}
            height={800}
            sizes="(max-width: 860px) 92vw, 500px"
            className={styles.photo}
          />
          <span className={styles.photoBadge}>Honest preparation</span>
        </Reveal>
      </div>
    </section>
  );
}
