import Link from "next/link";
import Reveal from "@/components/reveal";
import { Magnet } from "@/components/reactbits";
import styles from "./human-grade-section.module.css";

const highlights = [
  {
    number: "01",
    title: "Human Grade",
    body: "Crafted around human-grade ingredients—honest, recognizable food you can trust.",
    tone: "yellow",
  },
  {
    number: "02",
    title: "Freshly Cooked & Dehydrated",
    body: "Prepared in small batches and gently dehydrated to lock in natural flavour.",
    tone: "sky",
  },
  {
    number: "03",
    title: "Zero Added Preservatives",
    body: "No synthetic colours, no artificial fillers, and no added preservatives.",
    tone: "sage",
  },
] as const;

export default function HumanGradeSection() {
  return (
    <section className={styles.section} aria-labelledby="human-grade-title">
      <div className="section-wrap">
        <div className={styles.header}>
          <Reveal>
            <span className="eyebrow">Human Grade Standard</span>
            <h2 className="display-heading" id="human-grade-title">
              Real food.
              <br />
              <span>Human Grade</span> care.
            </h2>
          </Reveal>
          <Reveal className={styles.aside} delay={0.08}>
            <p>
              Selected FetchBox treats—including Yakies Puff Bites, Dehydrated
              Chicken &amp; Blueberry Treats, and Dehydrated Anchovies—are
              made with confirmed human-grade ingredients.
            </p>
            <Magnet padding={24} magnetStrength={1.3} maxOffset={7}>
              <Link className={styles.cta} href="/products">
                Explore Food Catalogue <span aria-hidden="true">↗</span>
              </Link>
            </Magnet>
          </Reveal>
        </div>

        <div className={styles.grid}>
          {highlights.map((item, idx) => (
            <Reveal key={item.number} delay={idx * 0.08} className={styles.cardWrap}>
              <article className={`${styles.card} ${styles[item.tone]}`}>
                <span className={styles.num}>{item.number}</span>
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
