"use client";

import Image from "next/image";
import Link from "next/link";
import { useCart } from "@/components/cart-provider";
import { products } from "@/lib/products";
import styles from "./cart-preview.module.css";

export default function CartPreview() {
  const { items, setQuantity, removeItem, clear } = useCart();

  if (items.length === 0) {
    return (
      <section className={styles.section}>
        <div className={`${styles.empty} section-wrap`}>
          <span aria-hidden="true">✳</span>
          <h2 className="display-heading">Your treat box is empty.</h2>
          <p>Choose Chicken Strips or Chicken Cubes to start a preview.</p>
          <Link className={styles.shopLink} href="/products">
            Explore the treats <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section className={styles.section}>
      <div className={`${styles.inner} section-wrap`}>
        <div className={styles.lines}>
          {items.map((item) => {
            const treat = products.find((product) => product.slug === item.slug);

            if (!treat) return null;

            return (
              <article className={styles.line} key={item.slug}>
                <div className={`${styles.art} ${styles[treat.accent]}`}>
                  {treat.image ? (
                    <Image
                      src={treat.image}
                      alt={treat.imageAlt}
                      width={240}
                      height={240}
                      sizes="180px"
                      style={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: "14px" }}
                    />
                  ) : (
                    <span>{treat.number}</span>
                  )}
                </div>
                <div className={styles.details}>
                  <span className="eyebrow">{treat.kind}</span>
                  <h2>{treat.name}</h2>
                  <p>Freshly cooked &amp; dehydrated</p>
                  <div className={styles.controls}>
                    <span>Quantity</span>
                    <button
                      type="button"
                      aria-label={`Remove one ${treat.name}`}
                      onClick={() => setQuantity(treat.slug, item.quantity - 1)}
                    >
                      −
                    </button>
                    <output aria-label={`${item.quantity} ${treat.name}`}>
                      {item.quantity}
                    </output>
                    <button
                      type="button"
                      aria-label={`Add one ${treat.name}`}
                      onClick={() => setQuantity(treat.slug, item.quantity + 1)}
                    >
                      +
                    </button>
                  </div>
                </div>
                <button
                  className={styles.remove}
                  type="button"
                  onClick={() => removeItem(treat.slug)}
                >
                  Remove
                </button>
              </article>
            );
          })}
        </div>
        <aside className={styles.summary}>
          <span className="eyebrow">Preview only</span>
          <h2 className="display-heading">No checkout here.</h2>
          <p>
            Prices, pack details, and payment are not available. Your selected
            treats are saved for this browser tab.
          </p>
          <Link className={styles.shopLink} href="/products">
            Keep exploring <span aria-hidden="true">↗</span>
          </Link>
          <button className={styles.clear} type="button" onClick={clear}>
            Clear treat box
          </button>
        </aside>
      </div>
    </section>
  );
}
