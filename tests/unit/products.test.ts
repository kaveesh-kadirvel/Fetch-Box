import { describe, expect, it } from "vitest";
import { isPurchasableTreat, products } from "@/lib/products";

describe("treat catalog", () => {
  it("contains all four FetchBox treats in order", () => {
    expect(products.map(({ name }) => name)).toEqual([
      "Chicken Strips",
      "Chicken Cubes",
      "Whole Quail Treats",
      "Quail Portions",
    ]);
  });

  it("marks only Chicken Strips and Chicken Cubes as available and purchasable", () => {
    expect(products.map(({ slug, status }) => ({ slug, status }))).toEqual([
      { slug: "chicken-strips", status: "available" },
      { slug: "chicken-cubes", status: "available" },
      { slug: "whole-quail-treats", status: "coming-soon" },
      { slug: "quail-portions", status: "coming-soon" },
    ]);

    expect(isPurchasableTreat("chicken-strips")).toBe(true);
    expect(isPurchasableTreat("chicken-cubes")).toBe(true);
    expect(isPurchasableTreat("whole-quail-treats")).toBe(false);
    expect(isPurchasableTreat("quail-portions")).toBe(false);
  });

  it("assigns valid product image paths and categories", () => {
    for (const product of products) {
      expect(product.image).toMatch(/^\/assets\/products\/.+\.jpg$/);
      expect(product.imageAlt.length).toBeGreaterThan(0);
      expect(["chicken", "quail"]).toContain(product.category);
    }
  });
});
