import Image from "next/image";
import Link from "next/link";
import Reveal from "@/components/reveal";
import { accessoryCategories } from "@/lib/accessories";
import styles from "./accessories-section.module.css";

export default function AccessoriesSection({
  showHeaderCta = true,
}: {
  showHeaderCta?: boolean;
}) {
  return (
    <section
      className={styles.section}
      id="accessories"
      aria-labelledby="accessories-title"
    >
      <div className="section-wrap">
        <div className={styles.heading}>
          <Reveal>
            <span className="eyebrow">Pet Accessories</span>
            <h2 className="display-heading" id="accessories-title">
              Everything for
              <br />
              <span>happy tails</span> beyond the bowl.
            </h2>
          </Reveal>
          <Reveal className={styles.aside} delay={0.08}>
            <p>
              Six curated FetchBox accessory categories—tap any item below to
              preview its dedicated product page.
            </p>
            {showHeaderCta && (
              <Link className={styles.allBtn} href="/accessories">
                Explore Accessories <span aria-hidden="true">↗</span>
              </Link>
            )}
          </Reveal>
        </div>

        <div className={styles.grid}>
          {accessoryCategories.map((cat, idx) => (
            <Reveal key={cat.slug} delay={idx * 0.06} className={styles.cardWrap}>
              <article id={cat.slug} className={`${styles.card} ${styles[cat.accent]}`}>
                <div className={styles.media}>
                  <span className={styles.num}>{cat.number}</span>
                  <span className={styles.status}>Coming Soon</span>
                  <Image
                    src={cat.image}
                    alt={cat.imageAlt}
                    width={640}
                    height={420}
                    sizes="(max-width: 768px) 92vw, 380px"
                    className={styles.photo}
                  />
                </div>
                <div className={styles.body}>
                  <h3>{cat.name}</h3>
                  <p className={styles.tagline}>{cat.tagline}</p>
                  <ul className={styles.subList} aria-label={`${cat.name} products`}>
                    {cat.subcategories.map((sub) => (
                      <li key={sub.slug}>
                        <Link
                          href={`/accessories/products/${sub.slug}`}
                          className={styles.subLink}
                        >
                          <span>{sub.name}</span>
                          <span aria-hidden="true">↗</span>
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
