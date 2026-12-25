import Image from "next/image";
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
            Sample preview testimonials shown below — replace with verified
            customer reviews before launch.
          </p>
        </div>

        <div className={styles.track}>
          {testimonials.map((item, idx) => (
            <Reveal key={item.id} delay={idx * 0.08} className={styles.cardWrap}>
              <article className={`${styles.card} ${styles[item.accent]}`}>
                <div className={styles.cardTop}>
                  <div className={styles.avatar}>
                    <Image
                      src={item.avatar}
                      alt={item.avatarAlt}
                      width={120}
                      height={120}
                      sizes="56px"
                      className={styles.avatarImg}
                    />
                  </div>
                  <div>
                    <h3>{item.customerName}</h3>
                    <span className={styles.pet}>{item.petName}</span>
                  </div>
                </div>
                <p className={styles.quote}>“{item.quote}”</p>
                <div className={styles.cardFoot}>
                  <span className={styles.stars} aria-label={`${item.rating ?? 5} out of 5 stars`}>
                    {"★".repeat(item.rating ?? 5)}
                  </span>
                  <span className={styles.badge}>
                    {item.status === "confirmed"
                      ? "Verified Review"
                      : item.status === "mock"
                        ? "Sample Review"
                        : "Awaiting Approval"}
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
