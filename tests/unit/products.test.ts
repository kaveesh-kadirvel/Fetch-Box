import { describe, expect, it } from "vitest";
import {
  accessoryCategories,
  accessoryProducts,
  getAccessoryBySlug,
  getRelatedAccessories,
} from "@/lib/accessories";
import { isPurchasableTreat, products } from "@/lib/products";

describe("FetchBox food catalog", () => {
  it("includes the core treats and product-details.txt additions", () => {
    expect(products.map(({ slug }) => slug)).toEqual([
      "chicken-strips",
      "chicken-cubes",
      "yakies-puff-bites",
      "dehydrated-chicken-neck",
      "dehydrated-chicken-feet",
      "dehydrated-chicken-blueberry",
      "dehydrated-anchovies",
      "whole-quail-treats",
      "quail-portions",
    ]);
  });

  it("marks every food product as out of stock and non-purchasable", () => {
    for (const product of products) {
      expect(product.stockStatus).toBe("out-of-stock");
      expect(isPurchasableTreat(product.slug)).toBe(false);
    }
  });

  it("carries verified Human Grade flags and valid pricing fields", () => {
    const humanGradeSlugs = products
      .filter((product) => product.humanGrade)
      .map((product) => product.slug);

    expect(humanGradeSlugs).toEqual([
      "yakies-puff-bites",
      "dehydrated-chicken-blueberry",
      "dehydrated-anchovies",
    ]);

    for (const product of products) {
      expect(typeof product.humanGrade).toBe("boolean");
      if (product.pricing.originalPrice !== null) {
        expect(product.pricing.discountedPrice).not.toBeNull();
        expect(product.pricing.discountPercent).toBeGreaterThan(0);
      }
      if (product.image !== null) {
        expect(product.image).toMatch(/^\/assets\/products\/.+\.jpg$/);
      }
    }
  });
});

describe("FetchBox pet accessories categories", () => {
  it("includes all six accessory categories with independent coming-soon status", () => {
    expect(accessoryCategories.map(({ name }) => name)).toEqual([
      "Dog Bedding",
      "Walk Essentials",
      "Dog Toys",
      "Dog Clothing & Accessories",
      "Dog Bowls & Dining",
      "Dog Travel",
    ]);

    for (const category of accessoryCategories) {
      expect(category.stockStatus).toBe("coming-soon");
      expect(category.subcategories.length).toBeGreaterThan(0);
      for (const sub of category.subcategories) {
        expect(getAccessoryBySlug(sub.slug)).toBeDefined();
      }
    }
  });

  it("provides 20 individual accessory products with 4 non-self recommendations", () => {
    expect(accessoryProducts).toHaveLength(20);
    for (const product of accessoryProducts) {
      const related = getRelatedAccessories(product, 4);
      expect(related).toHaveLength(4);
      expect(related.some((item) => item.slug === product.slug)).toBe(false);
    }
  });
});
