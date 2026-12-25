import { formatInr, type ProductPricing as PricingType } from "@/lib/products";
import styles from "./product-pricing.module.css";

export default function ProductPricing({ pricing }: { pricing: PricingType }) {
  if (
    pricing.originalPrice !== null &&
    pricing.discountedPrice !== null &&
    pricing.discountPercent !== null
  ) {
    return (
      <div className={styles.wrap} aria-label="Product pricing">
        <span className={styles.discounted}>{formatInr(pricing.discountedPrice)}</span>
        <s className={styles.original}>{formatInr(pricing.originalPrice)}</s>
        <span className={styles.badge}>{pricing.discountPercent}% OFF</span>
      </div>
    );
  }

  return (
    <p className={styles.pending}>
      {pricing.note ?? "Pricing awaiting founder confirmation"}
    </p>
  );
}
