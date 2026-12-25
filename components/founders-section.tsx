import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/reveal";
import { founders } from "@/lib/brand-content";
import styles from "./founders-section.module.css";

export default function FoundersSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  return (
    <section
      className={styles.section}
      id="founders"
      aria-labelledby="founders-title"
    >
      <div className="section-wrap">
        <div className={styles.header}>
          <Reveal>
            <span className="eyebrow">The Founders</span>
            <h2 className="display-heading" id="founders-title">
              The people behind
              <br />
              <span>FetchBox.</span>
            </h2>
          </Reveal>
          {compact && (
            <Link className={styles.storyLink} href="/story">
              Read Our Story <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>

        <div className={styles.grid}>
          {founders.map((founder, idx) => (
            <Reveal key={founder.id} delay={idx * 0.1} className={styles.cardWrap}>
              <article className={`${styles.card} ${styles[founder.accent]}`}>
                <div className={styles.portraitWrap}>
                  <Image
                    src={founder.portrait}
                    alt={founder.portraitAlt}
                    sizes="(max-width: 768px) 90vw, 460px"
                    className={styles.portrait}
                  />
                </div>
                <div className={styles.info}>
                  <span className={styles.role}>{founder.role}</span>
                  <h3>{founder.name}</h3>
                  <p className={styles.bio}>{founder.bio}</p>
                  {founder.bioStatus === "awaiting-founder" && (
                    <span className={styles.editNote}>
                      Editable biography · Awaiting founder copy
                    </span>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
