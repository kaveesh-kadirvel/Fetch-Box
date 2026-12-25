import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/add-to-cart-button";
import ProductPricing from "@/components/product-pricing";
import { GlareHover, TiltedCard } from "@/components/reactbits";
import { products, type Treat } from "@/lib/products";
import styles from "./treat-detail.module.css";

export default function TreatDetail({
  treat,
}: {
  treat: Treat;
  otherTreat?: Treat;
}) {
  const otherTreats = products.filter((item) => item.slug !== treat.slug).slice(0, 3);

  return (
    <main className={`${styles.page} ${styles[treat.accent]}`}>
      <section className={styles.section}>
        <div className={`${styles.inner} section-wrap`}>
          <div className={styles.visualCol}>
            <GlareHover
              width="100%"
              height="100%"
              borderRadius="32px"
              borderColor="transparent"
              background="transparent"
              glareColor="#FFF8E9"
              glareOpacity={0.28}
              mode="hover"
            >
              <div className={styles.art}>
                <span className={styles.sticker} aria-hidden="true">
                  out of
                  <br />
                  <b>stock</b>
                </span>
                {treat.image ? (
                  <TiltedCard
                    className={styles.tilted}
                    containerHeight="100%"
                    containerWidth="100%"
                    imageHeight="100%"
                    imageWidth="100%"
                    rotateAmplitude={7}
                    scaleOnHover={1.03}
                    glare={0.18}
                    radius={24}
                    floating={false}
                    gyroscope={false}
                  >
                    <Image
                      src={treat.image}
                      alt={treat.imageAlt}
                      width={960}
                      height={960}
                      priority
                      sizes="(max-width: 820px) 92vw, 520px"
                      className={styles.productPhoto}
                    />
                  </TiltedCard>
                ) : (
                  <div className={styles.photoPending}>
                    <span className={styles.pendingTag}>{treat.categoryLabel}</span>
                    <strong>{treat.name}</strong>
                    <span>{treat.packSize}</span>
                    <small>Product photo awaiting upload</small>
                  </div>
                )}
              </div>
            </GlareHover>
          </div>

          <div className={styles.copy}>
            <Link className={styles.back} href="/products">
              <span aria-hidden="true">←</span> All Food Products
            </Link>
            <div className={styles.badges}>
              <span className="eyebrow">{treat.kind}</span>
              {treat.humanGrade && (
                <span className={styles.humanPill}>Human Grade</span>
              )}
              <span className={styles.stockPill}>OUT OF STOCK</span>
            </div>
            <h1 className="display-heading">{treat.name}</h1>
            <p className={styles.description}>{treat.description}</p>

            <ProductPricing pricing={treat.pricing} />

            <p className={styles.packPlan}>Pack size: {treat.packSize}</p>

            <div className={styles.specBox}>
              <div>
                <strong>Ingredients</strong>
                <p>{treat.ingredients.join(", ")}</p>
              </div>
              {treat.specifications.map((spec) => (
                <div key={spec.label}>
                  <strong>{spec.label}</strong>
                  <p>{spec.value}</p>
                </div>
              ))}
            </div>

            <div className={styles.actions}>
              <AddToCartButton slug={treat.slug} />
              <Link className={styles.cartLink} href="/products">
                Browse Food Catalogue
              </Link>
            </div>
            <p className={styles.previewNote}>
              {treat.isComingSoon
                ? "Under development and currently out of stock. Conceptual details shown."
                : "Currently out of stock. Add to Cart is disabled for all food products."}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.more}>
        <div className="section-wrap">
          <span className="eyebrow">Explore more food treats</span>
          <h2 className="display-heading">More from FetchBox.</h2>
          <div className={styles.moreGrid}>
            {otherTreats.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className={styles.moreCard}
                data-cursor="VIEW"
              >
                {item.image ? (
                  <div className={styles.moreThumbWrap}>
                    <Image
                      src={item.image}
                      alt={item.imageAlt}
                      width={320}
                      height={320}
                      sizes="120px"
                      className={styles.moreThumb}
                    />
                  </div>
                ) : (
                  <div className={styles.moreThumbFallback}>{item.number}</div>
                )}
                <div>
                  <span className={styles.moreStatus}>OUT OF STOCK</span>
                  <h3>{item.name}</h3>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
