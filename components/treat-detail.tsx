import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/add-to-cart-button";
import ProductGallery from "@/components/product-gallery";
import ProductPricing from "@/components/product-pricing";
import { products, type Treat } from "@/lib/products";
import styles from "./treat-detail.module.css";

export default function TreatDetail({
  treat,
}: {
  treat: Treat;
  otherTreat?: Treat;
}) {
  const related = treat.relatedSlugs
    .map((slug) => products.find((item) => item.slug === slug))
    .filter((item): item is Treat => Boolean(item && item.slug !== treat.slug))
    .slice(0, 4);

  return (
    <main className={`${styles.page} ${styles[treat.accent]}`}>
      <section className={styles.section}>
        <div className="section-wrap">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/products">Food</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{treat.name}</span>
          </nav>

          <div className={styles.inner}>
            <div className={styles.visualCol}>
              <ProductGallery
                images={treat.images}
                productName={treat.name}
                categoryLabel={treat.categoryLabel}
                slug={treat.slug}
                statusLabel={treat.isComingSoon ? "Coming Soon · Out of Stock" : "Out of Stock"}
                packOrVariantNote={treat.packSize}
              />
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
        </div>
      </section>

      <section className={styles.more} aria-labelledby="more-tails-wag-title">
        <div className="section-wrap">
          <span className="eyebrow">Explore more food treats</span>
          <h2 className="display-heading" id="more-tails-wag-title">
            More to make tails wag
          </h2>
          <div className={styles.moreGrid}>
            {related.map((item) => (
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
                      sizes="140px"
                      className={styles.moreThumb}
                    />
                  </div>
                ) : (
                  <div className={styles.moreThumbFallback}>{item.number}</div>
                )}
                <div className={styles.moreInfo}>
                  <span className={styles.moreCategory}>{item.categoryLabel}</span>
                  <h3>{item.name}</h3>
                  <span className={styles.moreStatus}>OUT OF STOCK</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
