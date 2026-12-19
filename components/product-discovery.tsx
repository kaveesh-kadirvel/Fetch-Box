import Link from "next/link";
import { FlyingPosters, Magnet } from "@/components/reactbits";
import styles from "./product-discovery.module.css";

const productPosters = [
  "/assets/products/chicken-strips.jpg",
  "/assets/products/chicken-cubes.jpg",
  "/assets/products/whole-quail-treats.jpg",
  "/assets/products/quail-portions.jpg",
];

export default function ProductDiscovery() {
  return (
    <section className={styles.section} aria-labelledby="product-discovery-title">
      <div className={`${styles.inner} section-wrap`}>
        <div className={styles.copy}>
          <span className="eyebrow">Four treats, one standard</span>
          <h2 className="display-heading" id="product-discovery-title">
            Chicken now.
            <br />
            <span>Quail coming soon.</span>
          </h2>
          <p>
            Start with Chicken Strips or Chicken Cubes (planned 50g and 100g
            packs), and preview Whole Quail Treats and Quail Portions currently
            under development.
          </p>
          <Magnet padding={28} magnetStrength={1.4} maxOffset={8}>
            <Link className={styles.link} href="/products/chicken-strips" data-cursor="STRIPS">
              Meet Chicken Strips <span aria-hidden="true">↗</span>
            </Link>
          </Magnet>
        </div>
        <div className={styles.posterStage} aria-hidden="true">
          <FlyingPosters
            items={productPosters}
            forceFallback
            className={styles.posters}
          />
          <span className={styles.sticker}>
            four treats
            <br />
            one happy box
          </span>
        </div>
      </div>
    </section>
  );
}
