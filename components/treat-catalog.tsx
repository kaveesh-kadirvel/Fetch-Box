"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import AddToCartButton from "@/components/add-to-cart-button";
import Reveal from "@/components/reveal";
import { GlareHover, TiltedCard } from "@/components/reactbits";
import { products } from "@/lib/products";
import styles from "./treat-catalog.module.css";

type FilterKey = "all" | "chicken" | "quail";

export default function TreatCatalog() {
  const [filter, setFilter] = useState<FilterKey>("all");

  const visibleProducts = products.filter((item) => {
    if (filter === "all") return true;
    return item.category === filter;
  });

  return (
    <section className={styles.section}>
      <div className="section-wrap">
        <div className={styles.categoryBar} role="tablist" aria-label="Filter treats by category">
          <button
            type="button"
            role="tab"
            aria-selected={filter === "all"}
            className={`${styles.catPill} ${filter === "all" ? styles.catActive : ""}`}
            onClick={() => setFilter("all")}
          >
            All Treats (4)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "chicken"}
            className={`${styles.catPill} ${filter === "chicken" ? styles.catActive : ""}`}
            onClick={() => setFilter("chicken")}
          >
            Initial · Chicken (2)
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={filter === "quail"}
            className={`${styles.catPill} ${filter === "quail" ? styles.catActive : ""}`}
            onClick={() => setFilter("quail")}
          >
            Coming Soon · Quail (2)
          </button>
        </div>

        <div className={styles.grid}>
          {visibleProducts.map((product, index) => {
            const isComingSoon = product.status === "coming-soon";
            return (
              <Reveal className={styles.reveal} delay={index * 0.08} key={product.slug}>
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
                      data-cursor={isComingSoon ? "PREVIEW" : "VIEW"}
                    >
                      <div className={styles.badgeRow}>
                        <span className={styles.number}>{product.number}</span>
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
                    </Link>
                    <div className={styles.details}>
                      <span className="eyebrow">{product.kind}</span>
                      <h2>
                        <Link href={`/products/${product.slug}`}>{product.name}</Link>
                      </h2>
                      <p>{product.description}</p>
                      {product.packPlanning && (
                        <p className={styles.packPlan}>{product.packPlanning}</p>
                      )}
                      <p className={styles.preparation}>
                        {isComingSoon
                          ? "Under development · Conceptual visual"
                          : "Freshly cooked & dehydrated · No added preservatives"}
                      </p>
                      <div className={styles.actions}>
                        <Link
                          className={styles.view}
                          href={`/products/${product.slug}`}
                        >
                          View treat <span aria-hidden="true">↗</span>
                        </Link>
                        <AddToCartButton slug={product.slug} />
                      </div>
                    </div>
                  </article>
                </GlareHover>
              </Reveal>
            );
          })}
        </div>

        <p className={styles.note}>
          No added preservatives. Prices and confirmed commercial pack inventory
          have not been published yet; cart is preview-only.
        </p>
      </div>
    </section>
  );
}
