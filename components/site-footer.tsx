"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { VariableProximity } from "@/components/reactbits";
import { products } from "@/lib/products";
import styles from "./site-footer.module.css";

export default function SiteFooter() {
  const wordmarkRef = useRef<HTMLDivElement>(null);

  return (
    <footer className={styles.footer}>
      <div className={`${styles.top} section-wrap`}>
        <div className={styles.brandBlock}>
          <Link href="/" className={styles.logoLink} aria-label="FetchBox home">
            <Image
              src="/assets/logo/fetchbox-logo.jpg"
              alt="FetchBox"
              width={168}
              height={112}
              className={styles.logo}
            />
          </Link>
          <span className={styles.kicker}>FETCHBOX · MADE FOR THE LITTLE MOMENTS</span>
          <p className={styles.signoff}>
            A little treat,
            <br />
            a lot of love.
          </p>
          <p className={styles.tamil} lang="ta">
            Anbu kaatta vaartha venam… oru treat podhum!
          </p>
        </div>

        <div className={styles.columns}>
          <div className={styles.col}>
            <h2 className={styles.colTitle}>Food &amp; Accessories</h2>
            <ul className={styles.linkList}>
              {products.slice(0, 4).map((product) => (
                <li key={product.slug}>
                  <Link href={`/products/${product.slug}`}>
                    <span>{product.name}</span>
                    <span className={styles.soonPill}>Out of Stock</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link href="/products">All {products.length} Food Products →</Link>
              </li>
              <li>
                <Link href="/accessories">Pet Accessories (6 Categories) →</Link>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Company</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/story">Our Story</Link>
              </li>
              <li>
                <Link href="/why-fetchbox">Why FetchBox</Link>
              </li>
              <li>
                <Link href="/ingredients">Ingredients &amp; Preparation</Link>
              </li>
              <li>
                <Link href="/contact">Contact</Link>
              </li>
              <li>
                <Link href="/cart">Treat Box Preview</Link>
              </li>
            </ul>
          </div>

          <div className={styles.col}>
            <h2 className={styles.colTitle}>Our Standard</h2>
            <div className={styles.promiseBadges}>
              <span>✳ Freshly cooked</span>
              <span>✳ Dehydrated</span>
              <span>✳ No added preservatives</span>
            </div>
            <div className={styles.stickers} aria-hidden="true">
              <span className={styles.stickerHeart}>♥</span>
              <span className={styles.stickerWoof}>woof!</span>
              <span className={styles.stickerSpark}>✳</span>
            </div>
          </div>
        </div>
      </div>

      <div className={`${styles.inner} section-wrap`}>
        <Link className={styles.wordmarkLink} href="/" aria-label="FetchBox home">
          <div ref={wordmarkRef} className={styles.wordmark}>
            <VariableProximity
              label="FetchBox"
              containerRef={wordmarkRef}
              radius={120}
              fromFontVariationSettings="'wght' 650"
              toFontVariationSettings="'wght' 850"
              fromColor="#FFF8E9"
              toColor="#F47F70"
              className={styles.wordmarkText}
              fontSize="1.7rem"
            />
          </div>
        </Link>
        <p className={styles.note}>
          Freshly cooked &amp; dehydrated treats. Preview-only storefront.
        </p>
        <span className={styles.copyright} suppressHydrationWarning>
          © {new Date().getFullYear()} FetchBox
        </span>
      </div>
    </footer>
  );
}
