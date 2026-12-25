import Reveal from "@/components/reveal";
import { testimonials } from "@/lib/brand-content";
import styles from "./testimonials-section.module.css";

export default function TestimonialsSection() {
  return (
    <section className={styles.section} aria-labelledby="testimonials-title">
      <div className="section-wrap">
        <div className={styles.header}>
          <Reveal>
            <span className="eyebrow">Pack Love · Testimonials</span>
            <h2 className="display-heading" id="testimonials-title">
              Stories from
              <br />
              <span>happy tails.</span>
            </h2>
          </Reveal>
          <p className={styles.notice}>
            Placeholder review cards below are clearly marked and awaiting
            founder-approved customer testimonials.
          </p>
        </div>

        <div className={styles.track}>
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className={styles.cardWrap}>
              <article className={`${styles.card} ${styles[item.accent]}`}>
                <div className={styles.cardTop}>
                  <div className={styles.avatar} aria-hidden="true">
                    🐾
                  </div>
                  <div>
                    <h3>{item.customerName}</h3>
                    <span className={styles.pet}>{item.petName}</span>
                  </div>
                </div>
                <p className={styles.quote}>“{item.quote}”</p>
                <div className={styles.cardFoot}>
                  <span className={styles.badge}>
                    {item.status === "confirmed"
                      ? `★ ${item.rating ?? 5}/5 Verified`
                      : "Awaiting Founder Approval"}
                  </span>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
