export type TreatSlug =
  | "chicken-strips"
  | "chicken-cubes"
  | "yakies-puff-bites"
  | "dehydrated-chicken-neck"
  | "dehydrated-chicken-feet"
  | "dehydrated-chicken-blueberry"
  | "dehydrated-anchovies"
  | "whole-quail-treats"
  | "quail-portions";

export type FoodCategory =
  | "chicken-treats"
  | "natural-chews"
  | "fish-treats"
  | "cheese-treats"
  | "upcoming-quail";

export type StockStatus = "out-of-stock" | "in-stock";

export type ProductPricing = {
  /** Editable MRP / original price in INR. Set to null when awaiting founder confirmation. */
  originalPrice: number | null;
  /** Editable selling price in INR after discount. Set to null when awaiting founder confirmation. */
  discountedPrice: number | null;
  /** Editable discount percentage (e.g. 5 for 5% OFF). */
  discountPercent: number | null;
  /** Optional note shown when pricing is not yet confirmed. */
  note?: string;
};

export type ProductImage = {
  src: string;
  alt: string;
  label: string;
};

export type Treat = {
  slug: TreatSlug;
  number: string;
  name: string;
  kind: string;
  category: FoodCategory;
  categoryLabel: string;
  humanGrade: boolean;
  stockStatus: StockStatus;
  isComingSoon?: boolean;
  shortDescription: string;
  description: string;
  ingredients: string[];
  packSize: string;
  specifications: { label: string; value: string }[];
  pricing: ProductPricing;
  image: string | null;
  imageAlt: string;
  images: ProductImage[];
  relatedSlugs: TreatSlug[];
  accent: "sky" | "yellow" | "lavender" | "coral" | "sage";
};

/**
 * Central FetchBox food catalogue.
 * Edit prices, stockStatus, pack sizes, or descriptions here.
 * All food products are currently set to "out-of-stock" per founder instruction.
 */
export const products: Treat[] = [
  {
    slug: "chicken-strips",
    number: "01",
    name: "Chicken Strips",
    kind: "Initial Treat · Chicken",
    category: "chicken-treats",
    categoryLabel: "Chicken Treats",
    humanGrade: false,
    stockStatus: "out-of-stock",
    shortDescription:
      "Dehydrated chicken breast strips, freshly cooked and dehydrated with no added preservatives.",
    description:
      "FetchBox Chicken Strips are freshly cooked and dehydrated with no added preservatives.",
    ingredients: ["Chicken Breast (Dehydrated)"],
    packSize: "Planned pack sizes: 50g & 100g",
    specifications: [
      { label: "Preparation", value: "Freshly cooked & dehydrated" },
      { label: "Preservatives", value: "No added preservatives" },
    ],
    pricing: {
      originalPrice: null,
      discountedPrice: null,
      discountPercent: null,
      note: "Pricing awaiting founder confirmation",
    },
    image: "/assets/products/chicken-strips.jpg",
    imageAlt: "Studio photograph of dehydrated Chicken Strips",
    images: [
      {
        src: "/assets/products/chicken-strips.jpg",
        alt: "Studio photograph of dehydrated Chicken Strips",
        label: "Studio View",
      },
    ],
    relatedSlugs: [
      "chicken-cubes",
      "dehydrated-chicken-blueberry",
      "dehydrated-chicken-neck",
      "dehydrated-chicken-feet",
    ],
    accent: "sky",
  },
  {
    slug: "chicken-cubes",
    number: "02",
    name: "Chicken Cubes",
    kind: "Initial Treat · Chicken",
    category: "chicken-treats",
    categoryLabel: "Chicken Treats",
    humanGrade: false,
    stockStatus: "out-of-stock",
    shortDescription:
      "Bite-sized dehydrated chicken treats, freshly cooked and dehydrated with no added preservatives.",
    description:
      "FetchBox Chicken Cubes are bite-sized dehydrated chicken treats, freshly cooked and dehydrated with zero added preservatives.",
    ingredients: ["Chicken (Dehydrated)"],
    packSize: "Planned pack sizes: 50g & 100g",
    specifications: [
      { label: "Preparation", value: "Freshly cooked & dehydrated" },
      { label: "Preservatives", value: "No added preservatives" },
    ],
    pricing: {
      originalPrice: null,
      discountedPrice: null,
      discountPercent: null,
      note: "Pricing awaiting founder confirmation",
    },
    image: "/assets/products/chicken-cubes.jpg",
    imageAlt: "Studio photograph of bite-sized dehydrated Chicken Cubes",
    images: [
      {
        src: "/assets/products/chicken-cubes.jpg",
        alt: "Studio photograph of bite-sized dehydrated Chicken Cubes",
        label: "Studio View",
      },
    ],
    relatedSlugs: [
      "chicken-strips",
      "dehydrated-chicken-blueberry",
      "yakies-puff-bites",
      "dehydrated-chicken-neck",
    ],
    accent: "yellow",
  },
  {
    slug: "yakies-puff-bites",
    number: "03",
    name: "Yakies Puff Bites",
    kind: "Human Grade · Vegetarian & Gluten-Free",
    category: "cheese-treats",
    categoryLabel: "Cheese Treats",
    humanGrade: true,
    stockStatus: "out-of-stock",
    shortDescription:
      "100% natural, gluten-free crunchy cheese puff bites crafted from smoke-dried milk.",
    description:
      "Handcrafted using a traditional Himalayan-style recipe, Yakies Puff Bites are light, crunchy, bite-sized treats made with human-grade ingredients. Grain-free, gluten-free, and suitable for dogs 12 weeks and above.",
    ingredients: ["Fresh Milk Cheese (Smoke-dried & Puffed)"],
    packSize: "70 g",
    specifications: [
      { label: "Diet", value: "100% Natural, Vegetarian & Gluten-Free" },
      { label: "Suitable Age", value: "12 weeks and above" },
      { label: "Storage", value: "Store in a cool, dry place" },
    ],
    pricing: {
      originalPrice: 199,
      discountedPrice: 189,
      discountPercent: 5,
    },
    image: null,
    imageAlt: "Studio photograph of crunchy Yakies Puff Bites dog treats",
    images: [],
    relatedSlugs: [
      "chicken-cubes",
      "dehydrated-chicken-blueberry",
      "dehydrated-anchovies",
      "chicken-strips",
    ],
    accent: "yellow",
  },
  {
    slug: "dehydrated-chicken-neck",
    number: "04",
    name: "Dehydrated Chicken Neck",
    kind: "Natural Chew",
    category: "natural-chews",
    categoryLabel: "Natural Chews",
    humanGrade: false,
    stockStatus: "out-of-stock",
    shortDescription:
      "Single-ingredient dehydrated chicken necks rich in glucosamine and chondroitin for joint & dental support.",
    description:
      "FetchBox Dehydrated Chicken Neck chews contain only dehydrated chicken necks—naturally rich in glucosamine and chondroitin to support joint health and help scrape away plaque during chewing, with no additives or hormones.",
    ingredients: ["Chicken Necks (Dehydrated)"],
    packSize: "70 g",
    specifications: [
      { label: "Energy", value: "30 kcals" },
      { label: "Protein / Fat", value: "3.5 g Protein · 1.0 g Fat" },
      { label: "Storage", value: "Refrigerate after opening (up to 1 month)" },
    ],
    pricing: {
      originalPrice: 249,
      discountedPrice: 237,
      discountPercent: 5,
    },
    image: null,
    imageAlt: "Studio photograph of Dehydrated Chicken Neck dog chews",
    images: [],
    relatedSlugs: [
      "dehydrated-chicken-feet",
      "chicken-strips",
      "chicken-cubes",
      "dehydrated-chicken-blueberry",
    ],
    accent: "sage",
  },
  {
    slug: "dehydrated-chicken-feet",
    number: "05",
    name: "Dehydrated Chicken Feet",
    kind: "Natural Chew",
    category: "natural-chews",
    categoryLabel: "Natural Chews",
    humanGrade: false,
    stockStatus: "out-of-stock",
    shortDescription:
      "Crunchy dehydrated chicken feet chews supporting coat health, joint mobility, and dental hygiene.",
    description:
      "Contains only dehydrated chicken feet—naturally rich in glucosamine, chondroitin, and fatty acids that support healthy skin, shiny coats, joint comfort, and dental hygiene.",
    ingredients: ["Chicken Feet (Dehydrated)"],
    packSize: "80 g (8 Pcs)",
    specifications: [
      { label: "Energy", value: "73 kcals" },
      { label: "Protein / Fat", value: "6.6 g Protein · 5.0 g Fat" },
      { label: "Storage", value: "Refrigerate after opening (up to 1 month)" },
    ],
    pricing: {
      originalPrice: 249,
      discountedPrice: 237,
      discountPercent: 5,
    },
    image: null,
    imageAlt: "Studio photograph of Dehydrated Chicken Feet dog chews",
    images: [],
    relatedSlugs: [
      "dehydrated-chicken-neck",
      "chicken-strips",
      "chicken-cubes",
      "dehydrated-anchovies",
    ],
    accent: "sky",
  },
  {
    slug: "dehydrated-chicken-blueberry",
    number: "06",
    name: "Dehydrated Chicken & Blueberry Treats",
    kind: "Human Grade · Limited-Ingredient Jerky",
    category: "chicken-treats",
    categoryLabel: "Chicken Treats",
    humanGrade: true,
    stockStatus: "out-of-stock",
    shortDescription:
      "Slow-cooked and dehydrated farm-fresh chicken breast and blueberries—grain-free, high-protein, zero fillers.",
    description:
      "A two-ingredient dehydrated treat made by slow-cooking farm-fresh chicken breast and antioxidant-rich blueberries in small batches to retain natural flavour and nutrition, with zero preservatives or added flavours.",
    ingredients: ["Farm-Fresh Chicken Breast", "Blueberries"],
    packSize: "70 g",
    specifications: [
      { label: "Profile", value: "Grain-free · High-protein · Low-fat" },
      { label: "Preservatives", value: "Zero preservatives or fillers" },
      { label: "Storage", value: "Refrigerate after opening (up to 1 month)" },
    ],
    pricing: {
      originalPrice: 349,
      discountedPrice: 332,
      discountPercent: 5,
    },
    image: null,
    imageAlt: "Studio photograph of Dehydrated Chicken and Blueberry dog treats",
    images: [],
    relatedSlugs: [
      "chicken-strips",
      "chicken-cubes",
      "yakies-puff-bites",
      "dehydrated-anchovies",
    ],
    accent: "lavender",
  },
  {
    slug: "dehydrated-anchovies",
    number: "07",
    name: "Dehydrated Anchovies Treats",
    kind: "Human Grade · Single-Ingredient Fish",
    category: "fish-treats",
    categoryLabel: "Fish Treats",
    humanGrade: true,
    stockStatus: "out-of-stock",
    shortDescription:
      "Single-ingredient dehydrated anchovies packed with natural Omega-3, protein, and zero preservatives.",
    description:
      "Gently dehydrated in small batches using human-grade, single-ingredient anchovies to preserve maximum nutrition and crunch. Ideal for dogs with poultry sensitivities, with zero fillers or added flavours.",
    ingredients: ["Anchovies (Dehydrated)"],
    packSize: "70 g",
    specifications: [
      { label: "Profile", value: "Single-ingredient · Grain-free · Omega-3" },
      { label: "Preservatives", value: "Zero preservatives or fillers" },
      { label: "Storage", value: "Store in a cool, dry place" },
    ],
    pricing: {
      originalPrice: 399,
      discountedPrice: 380,
      discountPercent: 5,
    },
    image: null,
    imageAlt: "Studio photograph of Dehydrated Anchovies dog treats",
    images: [],
    relatedSlugs: [
      "yakies-puff-bites",
      "dehydrated-chicken-blueberry",
      "chicken-cubes",
      "dehydrated-chicken-feet",
    ],
    accent: "coral",
  },
  {
    slug: "whole-quail-treats",
    number: "08",
    name: "Whole Quail Treats",
    kind: "Upcoming · Quail",
    category: "upcoming-quail",
    categoryLabel: "Upcoming Quail",
    humanGrade: false,
    stockStatus: "out-of-stock",
    isComingSoon: true,
    shortDescription:
      "Whole Quail Treats are currently under development. Conceptual visual shown ahead of release.",
    description:
      "Whole Quail Treats are currently under development at FetchBox. Final commercial formulation, pack size, and pricing will be published once confirmed.",
    ingredients: ["Quail (Under development)"],
    packSize: "Pack size to be announced",
    specifications: [
      { label: "Status", value: "Coming Soon · Under Development" },
    ],
    pricing: {
      originalPrice: null,
      discountedPrice: null,
      discountPercent: null,
      note: "Coming Soon · Price to be announced",
    },
    image: "/assets/products/whole-quail-treats.jpg",
    imageAlt: "Conceptual studio photograph of Whole Quail Treats",
    images: [
      {
        src: "/assets/products/whole-quail-treats.jpg",
        alt: "Conceptual studio photograph of Whole Quail Treats",
        label: "Conceptual Studio View",
      },
    ],
    relatedSlugs: [
      "quail-portions",
      "dehydrated-chicken-neck",
      "dehydrated-chicken-feet",
      "chicken-strips",
    ],
    accent: "lavender",
  },
  {
    slug: "quail-portions",
    number: "09",
    name: "Quail Portions",
    kind: "Upcoming · Quail",
    category: "upcoming-quail",
    categoryLabel: "Upcoming Quail",
    humanGrade: false,
    stockStatus: "out-of-stock",
    isComingSoon: true,
    shortDescription:
      "Quail Portions are currently under development. Conceptual visual shown ahead of release.",
    description:
      "Quail Portions are currently under development at FetchBox. Final commercial formulation, pack size, and pricing will be published once confirmed.",
    ingredients: ["Quail Portions (Under development)"],
    packSize: "Pack size to be announced",
    specifications: [
      { label: "Status", value: "Coming Soon · Under Development" },
    ],
    pricing: {
      originalPrice: null,
      discountedPrice: null,
      discountPercent: null,
      note: "Coming Soon · Price to be announced",
    },
    image: "/assets/products/quail-portions.jpg",
    imageAlt: "Conceptual studio photograph of Quail Portions",
    images: [
      {
        src: "/assets/products/quail-portions.jpg",
        alt: "Conceptual studio photograph of Quail Portions",
        label: "Conceptual Studio View",
      },
    ],
    relatedSlugs: [
      "whole-quail-treats",
      "chicken-cubes",
      "chicken-strips",
      "dehydrated-chicken-blueberry",
    ],
    accent: "coral",
  },
];

export function isPurchasableTreat(slug: TreatSlug): boolean {
  const treat = products.find((item) => item.slug === slug);
  return Boolean(treat && treat.stockStatus === "in-stock" && !treat.isComingSoon);
}

export function formatInr(amount: number): string {
  return `₹${amount.toLocaleString("en-IN")}`;
}
