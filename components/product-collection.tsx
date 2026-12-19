import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/add-to-cart-button";
import Reveal from "@/components/reveal";
import { GlareHover, TiltedCard } from "@/components/reactbits";
import { products } from "@/lib/products";
import styles from "./product-collection.module.css";

export default function ProductCollection() {
  return (
    <section className={styles.section} id="treats">
      <div className="section-wrap">
        <div className={styles.heading}>
          <Reveal>
            <span className="eyebrow">Our treat collection</span>
            <h2 className="display-heading">
              Four treats.
              <br />
              One honest <em>FetchBox.</em>
            </h2>
          </Reveal>
          <div className={styles.headingAside}>
            <p>
              Chicken Strips and Chicken Cubes are our initial treats. Whole
              Quail Treats and Quail Portions are coming soon.
            </p>
            <Link className={styles.allLink} href="/products" data-cursor="SHOP">
              Open full shop <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </div>

        <div className={styles.grid}>
          {products.map((product, index) => {
            const isComingSoon = product.status === "coming-soon";
            return (
              <Reveal
                className={styles.cardReveal}
                delay={index * 0.08}
                key={product.slug}
              >
                <GlareHover
                  className={styles.glare}
                  width="100%"
                  height="100%"
                  borderRadius="28px"
                  borderColor="transparent"
                  background="transparent"
                  glareColor="#FFF8E9"
                  glareOpacity={0.26}
                  mode="hover"
                >
                  <article className={`${styles.card} ${styles[product.accent]}`}>
                    <Link
                      href={`/products/${product.slug}`}
                      className={styles.art}
                      data-cursor={isComingSoon ? "PREVIEW" : "VIEW"}
                      aria-label={`View ${product.name}`}
                    >
                      <div className={styles.badgeRow}>
                        <span className={styles.badge}>{product.number}</span>
                        <span
                          className={`${styles.statusBadge} ${
                            isComingSoon ? styles.comingSoon : styles.available
                          }`}
                        >
                          {isComingSoon ? "Coming Soon" : "Initial Treat"}
                        </span>
                      </div>
                      <TiltedCard
                        className={styles.tilted}
                        containerHeight="100%"
                        containerWidth="100%"
                        imageHeight="100%"
                        imageWidth="100%"
                        rotateAmplitude={6}
                        scaleOnHover={1.03}
                        glare={0.16}
                        radius={20}
                        floating={false}
                        gyroscope={false}
                      >
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          width={720}
                          height={720}
                          sizes="(max-width: 860px) 90vw, 480px"
                          className={styles.productPhoto}
                        />
                      </TiltedCard>
                    </Link>

                    <div className={styles.details}>
                      <span className="eyebrow">{product.kind}</span>
                      <h3>
                        <Link href={`/products/${product.slug}`}>{product.name}</Link>
                      </h3>
                      <p className={styles.desc}>{product.description}</p>
                      {product.packPlanning && (
                        <p className={styles.packPlan}>{product.packPlanning}</p>
                      )}
                      <div className={styles.cardActions}>
                        <Link
                          className={styles.cardCta}
                          href={`/products/${product.slug}`}
                        >
                          View details <span aria-hidden="true">↗</span>
                        </Link>
                        <AddToCartButton slug={product.slug} className={styles.cartBtn} />
                      </div>
                    </div>
                  </article>
                </GlareHover>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
