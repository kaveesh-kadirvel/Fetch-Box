"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AddToCartButton from "@/components/add-to-cart-button";
import ProductPricing from "@/components/product-pricing";
import Reveal from "@/components/reveal";
import { GlareHover, TiltedCard } from "@/components/reactbits";
import { products } from "@/lib/products";
import styles from "./treat-catalog.module.css";

type FilterKey =
  | "all"
  | "human-grade"
  | "chicken-treats"
  | "natural-chews"
  | "specialty"
  | "upcoming-quail";

export default function TreatCatalog() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleProducts = products.filter((item) => {
    if (filter === "all") return true;
    if (filter === "human-grade") return item.humanGrade;
    if (filter === "specialty") {
      return item.category === "cheese-treats" || item.category === "fish-treats";
    }
    return item.category === filter;
  });

  return (
    <section className={styles.section}>
      <div className="section-wrap">
        <div className={styles.categoryBar} role="tablist" aria-label="Filter food products">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`${styles.catPill} ${filter === "all" ? styles.catActive : ""}`}
            onClick={() => setFilter("all")}
          >
            All Food ({products.length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "human-grade"}
            className={`${styles.catPill} ${filter === "human-grade" ? styles.catActive : ""}`}
            onClick={() => setFilter("human-grade")}
          >
            Human Grade ({products.filter((p) => p.humanGrade).length})
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "chicken-treats"}
            className={`${styles.catPill} ${filter === "chicken-treats" ? styles.catActive : ""}`}
            onClick={() => setFilter("chicken-treats")}
          >
            Chicken Treats (3)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "natural-chews"}
            className={`${styles.catPill} ${filter === "natural-chews" ? styles.catActive : ""}`}
            onClick={() => setFilter("natural-chews")}
          >
            Natural Chews (2)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "specialty"}
            className={`${styles.catPill} ${filter === "specialty" ? styles.catActive : ""}`}
            onClick={() => setFilter("specialty")}
          >
            Cheese &amp; Fish (2)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "upcoming-quail"}
            className={`${styles.catPill} ${filter === "upcoming-quail" ? styles.catActive : ""}`}
            onClick={() => setFilter("upcoming-quail")}
          >
            Upcoming Quail (2)
          </button>
        </div>

        <div className={styles.grid}>
          {visibleProducts.map((product, index) => (
            <Reveal className={styles.reveal} delay={index * 0.05} key={product.slug}>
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
                    className={styles.art}
                    href={`/products/${product.slug}`}
                    aria-label={`Learn about ${product.name}`}
                    data-cursor="VIEW"
                  >
                    <div className={styles.badgeRow}>
                      <span className={styles.number}>{product.number}</span>
                      <div className={styles.pillGroup}>
                        {product.humanGrade && (
                          <span className={styles.humanBadge}>Human Grade</span>
                        )}
                        <span className={styles.statusBadge}>OUT OF STOCK</span>
                      </div>
                    </div>
                    {product.image ? (
                      <TiltedCard
                        className={styles.tilted}
                        containerHeight="100%"
                        containerWidth="100%"
                        imageHeight="100%"
                        imageWidth="100%"
                        rotateAmplitude={7}
                        scaleOnHover={1.03}
                        glare={0.18}
                        radius={18}
                        floating={false}
                        gyroscope={false}
                      >
                        <Image
                          src={product.image}
                          alt={product.imageAlt}
                          width={720}
                          height={720}
                          sizes="(max-width: 900px) 90vw, 460px"
                          className={styles.productPhoto}
                        />
                      </TiltedCard>
                    ) : (
                      <div className={styles.photoPending}>
                        <span className={styles.pendingKicker}>{product.categoryLabel}</span>
                        <strong>{product.name}</strong>
                        <span className={styles.pendingPack}>{product.packSize}</span>
                        <small>Product photo awaiting upload</small>
                      </div>
                    )}
                  </Link>
                  <div className={styles.details}>
                    <span className="eyebrow">{product.kind}</span>
                    <h2>
                      <Link href={`/products/${product.slug}`}>{product.name}</Link>
                    </h2>
                    <p>{product.shortDescription}</p>
                    <p className={styles.packPlan}>{product.packSize}</p>
                    <ProductPricing pricing={product.pricing} />
                    <div className={styles.actions}>
                      <Link
                        className={styles.view}
                        href={`/products/${product.slug}`}
                      >
                        View details <span aria-hidden="true">↗</span>
                      </Link>
                      <AddToCartButton slug={product.slug} />
                    </div>
                  </div>
                </article>
              </GlareHover>
            </Reveal>
          ))}
        </div>

        <p className={styles.note}>
          All FetchBox food products are currently marked OUT OF STOCK. Edit
          pricing and stock fields in <code>lib/products.ts</code>.
        </p>
      </div>
    </section>
  );
}
