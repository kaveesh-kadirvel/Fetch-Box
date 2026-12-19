"use client";

import { useState } from "react";
import { isPurchasableTreat, type TreatSlug } from "@/lib/products";
import { useCart } from "@/components/cart-provider";
import styles from "./add-to-cart-button.module.css";

export default function AddToCartButton({
  slug,
  className,
}: {
  slug: TreatSlug;
  className?: string;
}) {
  const { addItem } = useCart();
  const [added, setAdded] = useState(false);
  const purchasable = isPurchasableTreat(slug);

  if (!purchasable) {
    return (
      <button
        className={`${styles.button} ${styles.disabled ?? ""} ${className ?? ""}`}
        type="button"
        disabled
        aria-disabled="true"
      >
        Coming Soon · Under Development
      </button>
    );
  }

  function handleAdd() {
    addItem(slug);
    setAdded(true);
    window.setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button
      className={`${styles.button} ${className ?? ""}`}
      type="button"
      onClick={handleAdd}
    >
      {added ? "Added to treat box ✓" : "Add to treat box"}
    </button>
  );
}
