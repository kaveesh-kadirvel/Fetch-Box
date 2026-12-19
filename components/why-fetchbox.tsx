import Reveal from "@/components/reveal";
import styles from "./why-fetchbox.module.css";

const reasons = [
  {
    number: "01",
    title: "Two happy shapes",
    body: "Chicken Strips or Chicken Cubes. Pick the little shape that suits your treat-time ritual.",
    color: "lavender",
    mark: "↗",
  },
  {
    number: "02",
    title: "A thoughtful process",
    body: "Freshly cooked, then dehydrated. A simple, considered way to prepare a chicken treat.",
    color: "sky",
    mark: "✳",
  },
  {
    number: "03",
    title: "Kept clear",
    body: "No added preservatives. Just the details you need to choose a treat for your dog.",
    color: "sage",
    mark: "♥",
  },
] as const;

export default function WhyFetchBox() {
  return (
    <section className={styles.section} id="why-fetchbox">
      <div className="section-wrap">
        <Reveal className={styles.heading}>
          <div>
            <span className="eyebrow">The FetchBox difference</span>
            <h2 className="display-heading">
              Good reasons.
              <br />
              <span>Kept simple.</span>
            </h2>
          </div>
          <p>
            Chicken treats, two playful shapes, and a little more joy in the
            everyday.
          </p>
        </Reveal>
        <div className={styles.grid}>
          {reasons.map((reason, index) => (
            <Reveal className={styles.reveal} delay={index * 0.1} key={reason.number}>
              <article className={`${styles.card} ${styles[reason.color]}`}>
                <span className={styles.number}>{reason.number}</span>
                <span className={styles.mark} aria-hidden="true">
                  {reason.mark}
                </span>
                <h3>{reason.title}</h3>
                <p>{reason.body}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
