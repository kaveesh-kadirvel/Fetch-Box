import Image from "next/image";
import Link from "next/link";
import AddToCartButton from "@/components/add-to-cart-button";
import { GlareHover, TiltedCard } from "@/components/reactbits";
import { products, type Treat } from "@/lib/products";
import styles from "./treat-detail.module.css";

export default function TreatDetail({
  treat,
}: {
  treat: Treat;
  otherTreat?: Treat;
}) {
  const isComingSoon = treat.status === "coming-soon";
  const otherTreats = products.filter((item) => item.slug !== treat.slug);

  return (
    <main className={`${styles.page} ${styles[treat.accent]}`}>
      <section className={styles.section}>
        <div className={`${styles.inner} section-wrap`}>
          <div className={styles.visualCol}>
            <GlareHover
              width="100%"
              height="auto"
              borderRadius="32px"
              borderColor="transparent"
              background="transparent"
              glareColor="#FFF8E9"
              glareOpacity={0.28}
              mode="hover"
            >
              <div className={styles.art}>
                <span className={styles.sticker} aria-hidden="true">
                  {isComingSoon ? (
                    <>
                      coming
                      <br />
                      <b>soon!</b>
                    </>
                  ) : (
                    <>
                      made with
                      <br />
                      <b>love!</b>
                    </>
                  )}
                </span>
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
              </div>
            </GlareHover>
          </div>

          <div className={styles.copy}>
            <Link className={styles.back} href="/products">
              <span aria-hidden="true">←</span> All four treats
            </Link>
            <div className={styles.badges}>
              <span className="eyebrow">{treat.kind}</span>
              <span
                className={`${styles.statusPill} ${
                  isComingSoon ? styles.comingSoon : styles.available
                }`}
              >
                {isComingSoon ? "Coming Soon" : "Initial Treat"}
              </span>
            </div>
            <h1 className="display-heading">{treat.name}</h1>
            <p className={styles.description}>{treat.description}</p>

            {treat.packPlanning && (
              <p className={styles.packPlan}>{treat.packPlanning}</p>
            )}

            <ul className={styles.facts}>
              <li>
                <span aria-hidden="true">✳</span> Freshly cooked
              </li>
              <li>
                <span aria-hidden="true">✳</span> Dehydrated
              </li>
              <li>
                <span aria-hidden="true">✳</span> No added preservatives
              </li>
            </ul>

            <div className={styles.actions}>
              <AddToCartButton slug={treat.slug} />
              {!isComingSoon && (
                <Link className={styles.cartLink} href="/cart">
                  Preview treat box
                </Link>
              )}
            </div>
            <p className={styles.previewNote}>
              {isComingSoon
                ? "Under development. Conceptual visual shown; this item is not available for purchase."
                : "Preview only. Prices and confirmed commercial inventory are not published yet."}
            </p>
          </div>
        </div>
      </section>

      <section className={styles.more}>
        <div className="section-wrap">
          <span className="eyebrow">Explore the rest of the box</span>
          <h2 className="display-heading">More from FetchBox.</h2>
          <div className={styles.moreGrid}>
            {otherTreats.map((item) => (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className={styles.moreCard}
                data-cursor="VIEW"
              >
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
                <div>
                  <span className={styles.moreStatus}>
                    {item.status === "coming-soon" ? "Coming Soon" : item.number}
                  </span>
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
