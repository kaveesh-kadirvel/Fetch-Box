import Image from "next/image";
import Link from "next/link";
import ProductGallery from "@/components/product-gallery";
import {
  getRelatedAccessories,
  type AccessoryProduct,
} from "@/lib/accessories";
import styles from "./accessory-detail.module.css";

export default function AccessoryDetail({
  product,
}: {
  product: AccessoryProduct;
}) {
  const related = getRelatedAccessories(product, 4);

  return (
    <main className={`${styles.page} ${styles[product.accent]}`}>
      <section className={styles.section}>
        <div className="section-wrap">
          <nav className={styles.breadcrumbs} aria-label="Breadcrumb">
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/accessories">Accessories</Link>
            <span aria-hidden="true">/</span>
            <Link href={`/accessories#${product.categorySlug}`}>
              {product.categoryName}
            </Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{product.name}</span>
          </nav>

          <div className={styles.inner}>
            <div className={styles.visualCol}>
              <ProductGallery
                images={product.images}
                productName={product.name}
                categoryLabel={product.categoryName}
                slug={product.slug}
                statusLabel="Coming Soon"
              />
            </div>

            <div className={styles.copy}>
              <Link className={styles.back} href="/accessories">
                <span aria-hidden="true">←</span> Back to Accessories
              </Link>

              <div className={styles.badges}>
                <span className="eyebrow">{product.categoryName}</span>
                <span className={styles.soonPill}>Coming Soon</span>
              </div>

              <h1 className="display-heading">{product.name}</h1>
              <p className={styles.shortDesc}>{product.shortDescription}</p>
              <p className={styles.description}>{product.description}</p>

              <div className={styles.specBox}>
                <div>
                  <strong>Key Features</strong>
                  <ul className={styles.featureList}>
                    {product.features.map((feat) => (
                      <li key={feat}>{feat}</li>
                    ))}
                  </ul>
                </div>
                <div>
                  <strong>Materials</strong>
                  <p>{product.materials}</p>
                </div>
                <div>
                  <strong>Sizes &amp; Variants</strong>
                  <p>{product.variants}</p>
                </div>
                <div>
                  <strong>Availability</strong>
                  <p>Coming Soon — not yet available for purchase.</p>
                </div>
              </div>

              <div className={styles.actionBox}>
                <button
                  type="button"
                  disabled
                  aria-disabled="true"
                  className={styles.disabledBtn}
                >
                  Coming Soon · Notify &amp; Shop Opening Soon
                </button>
                <p className={styles.previewNote}>
                  This accessory category is in preparation. Pricing and checkout
                  are not enabled yet.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.more} aria-labelledby="related-accessories-title">
        <div className="section-wrap">
          <span className="eyebrow">Explore more essentials</span>
          <h2 className="display-heading" id="related-accessories-title">
            More to make tails wag
          </h2>
          <div className={styles.moreGrid}>
            {related.map((item) => {
              const thumb = item.images[0];
              return (
                <Link
                  key={item.slug}
                  href={`/accessories/products/${item.slug}`}
                  className={styles.moreCard}
                >
                  {thumb ? (
                    <div className={styles.moreThumbWrap}>
                      <Image
                        src={thumb.src}
                        alt={thumb.alt}
                        width={240}
                        height={240}
                        sizes="110px"
                        className={styles.moreThumb}
                      />
                    </div>
                  ) : (
                    <div className={styles.moreThumbFallback}>
                      <span>{item.categoryName}</span>
                    </div>
                  )}
                  <div className={styles.moreInfo}>
                    <span className={styles.moreCategory}>{item.categoryName}</span>
                    <h3>{item.name}</h3>
                    <span className={styles.moreStatus}>Coming Soon</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>
    </main>
  );
}
