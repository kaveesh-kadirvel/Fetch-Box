import Image from "next/image";
import Reveal from "@/components/reveal";
import styles from "./simple-promise.module.css";

const steps = [
  {
    number: "01",
    label: "Freshly cooked",
    note: "Prepared fresh before dehydration.",
    tone: "coral",
  },
  {
    number: "02",
    label: "Dehydrated",
    note: "Gently dehydrated into Chicken Strips and Chicken Cubes.",
    tone: "sky",
  },
  {
    number: "03",
    label: "No added preservatives",
    note: "Kept simple with zero added preservatives.",
    tone: "sage",
  },
] as const;

export default function SimplePromise() {
  return (
    <section className={styles.section} id="our-way">
      <div className="section-wrap">
        <div className={styles.headerGrid}>
          <Reveal className={styles.intro}>
            <span className="eyebrow">Our way</span>
            <h2 className="display-heading">
              Good treats.
              <br />
              <span>Kept simple.</span>
            </h2>
            <p>
              Freshly cooked and dehydrated. No added preservatives. Just two
              chicken treats for the moments that matter.
            </p>
          </Reveal>
          <Reveal className={styles.photoCard} delay={0.1}>
            <Image
              src="/assets/images/community-milo-beagle.png"
              alt="Dog enjoying FetchBox treats from a bright yellow ceramic bowl"
              width={900}
              height={720}
              sizes="(max-width: 860px) 92vw, 460px"
              className={styles.photo}
            />
            <span className={styles.photoTag}>Freshly cooked &amp; dehydrated</span>
          </Reveal>
        </div>

        <div className={styles.stepsGrid}>
          {steps.map((step, index) => (
            <Reveal key={step.number} delay={index * 0.1} className={styles.cardWrap}>
              <article className={`${styles.stepCard} ${styles[step.tone]}`}>
                <div className={styles.cardTop}>
                  <span className={styles.stepNumber}>{step.number}</span>
                  <span className={styles.spark} aria-hidden="true">
                    ✳
                  </span>
                </div>
                <h3>{step.label}</h3>
                <p>{step.note}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
