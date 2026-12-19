"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCart } from "@/components/cart-provider";
import styles from "./cart-link.module.css";

export default function CartLink() {
  const { itemCount } = useCart();
  const isCurrent = usePathname() === "/cart";

  return (
    <Link
      className={`${styles.link} ${isCurrent ? styles.active : ""}`}
      href="/cart"
      aria-label={`Treat box, ${itemCount} ${itemCount === 1 ? "item" : "items"}`}
      aria-current={isCurrent ? "page" : undefined}
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path
          d="M4 8h16l-1.2 12H5.2L4 8Zm4 0a4 4 0 0 1 8 0"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className={styles.count}>{itemCount}</span>
    </Link>
  );
}
