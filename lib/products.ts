export type TreatSlug =
  | "chicken-strips"
  | "chicken-cubes"
  | "whole-quail-treats"
  | "quail-portions";

export type TreatStatus = "available" | "coming-soon";

export type Treat = {
  slug: TreatSlug;
  number: string;
  name: string;
  kind: string;
  category: "chicken" | "quail";
  status: TreatStatus;
  description: string;
  packPlanning?: string;
  image: string;
  imageAlt: string;
  accent: "sky" | "yellow" | "lavender" | "coral";
};

export const products: Treat[] = [
  {
    slug: "chicken-strips",
    number: "01",
    name: "Chicken Strips",
    kind: "Initial treat · Chicken",
    category: "chicken",
    status: "available",
    description:
      "Dehydrated chicken breast strips, freshly cooked and dehydrated with no added preservatives.",
    packPlanning: "Planned pack sizes: 50g and 100g",
    image: "/assets/products/chicken-strips.jpg",
    imageAlt: "Studio photograph of dehydrated Chicken Strips",
    accent: "sky",
  },
  {
    slug: "chicken-cubes",
    number: "02",
    name: "Chicken Cubes",
    kind: "Initial treat · Chicken",
    category: "chicken",
    status: "available",
    description:
      "Bite-sized dehydrated chicken treats, freshly cooked and dehydrated with no added preservatives.",
    packPlanning: "Planned pack sizes: 50g and 100g",
    image: "/assets/products/chicken-cubes.jpg",
    imageAlt: "Studio photograph of bite-sized dehydrated Chicken Cubes",
    accent: "yellow",
  },
  {
    slug: "whole-quail-treats",
    number: "03",
    name: "Whole Quail Treats",
    kind: "Upcoming · Quail",
    category: "quail",
    status: "coming-soon",
    description:
      "Whole Quail Treats are currently under development. Conceptual product visual shown ahead of release.",
    image: "/assets/products/whole-quail-treats.jpg",
    imageAlt: "Conceptual studio photograph of Whole Quail Treats",
    accent: "lavender",
  },
  {
    slug: "quail-portions",
    number: "04",
    name: "Quail Portions",
    kind: "Upcoming · Quail",
    category: "quail",
    status: "coming-soon",
    description:
      "Quail Portions are currently under development. Conceptual product visual shown ahead of release.",
    image: "/assets/products/quail-portions.jpg",
    imageAlt: "Conceptual studio photograph of Quail Portions",
    accent: "coral",
  },
];

export function isPurchasableTreat(slug: TreatSlug): boolean {
  const treat = products.find((item) => item.slug === slug);
  return treat?.status === "available";
}
