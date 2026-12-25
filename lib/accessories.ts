export type AccessoryCategory = {
  slug: string;
  number: string;
  name: string;
  tagline: string;
  subcategories: string[];
  stockStatus: "coming-soon";
  accent: "sky" | "yellow" | "coral" | "lavender" | "sage" | "tangerine";
  image: string;
  imageAlt: string;
};

/**
 * FetchBox Pet Accessories categories.
 * Independent from food product stockStatus; expand with individual SKUs when ready.
 */
export const accessoryCategories: AccessoryCategory[] = [
  {
    slug: "dog-bedding",
    number: "01",
    name: "Dog Bedding",
    tagline: "Cosy corners for slow afternoon naps.",
    subcategories: ["Beds", "Mats", "Blankets and cushions"],
    stockStatus: "coming-soon",
    accent: "lavender",
    image: "/assets/images/hero-dog.png",
    imageAlt: "Three dogs resting in a warm cream and yellow studio",
  },
  {
    slug: "walk-essentials",
    number: "02",
    name: "Walk Essentials",
    tagline: "Everyday gear for favourite routes.",
    subcategories: ["Collars", "Leashes", "Harnesses"],
    stockStatus: "coming-soon",
    accent: "sky",
    image: "/assets/images/community-coco-golden.png",
    imageAlt: "Dog wearing a collar outdoors in golden-hour grass",
  },
  {
    slug: "dog-toys",
    number: "03",
    name: "Dog Toys",
    tagline: "Playtime favourites for every kind of wag.",
    subcategories: [
      "Toys",
      "Interactive toys",
      "Chew toys",
      "Fetch toys",
      "Plush toys",
      "Rope toys",
      "Squeaky toys",
    ],
    stockStatus: "coming-soon",
    accent: "yellow",
    image: "/assets/images/hero-dog.png",
    imageAlt: "Playful dogs sitting together in the studio",
  },
  {
    slug: "dog-clothing-accessories",
    number: "04",
    name: "Dog Clothing & Accessories",
    tagline: "Thoughtful everyday wear and fit.",
    subcategories: ["Muzzles", "Clothing and accessories"],
    stockStatus: "coming-soon",
    accent: "coral",
    image: "/assets/images/community-coco-golden.png",
    imageAlt: "Dog sitting outdoors in warm sunlight",
  },
  {
    slug: "dog-bowls-dining",
    number: "05",
    name: "Dog Bowls & Dining",
    tagline: "Mealtime essentials built for happy tummies.",
    subcategories: ["Bowls", "Diners", "Travel and feeding accessories"],
    stockStatus: "coming-soon",
    accent: "sage",
    image: "/assets/images/community-milo-beagle.png",
    imageAlt: "Dog eating from a bright yellow ceramic bowl",
  },
  {
    slug: "dog-travel",
    number: "06",
    name: "Dog Travel",
    tagline: "Safe, calm journeys near and far.",
    subcategories: ["Crates and carriers", "Travel accessories"],
    stockStatus: "coming-soon",
    accent: "tangerine",
    image: "/assets/images/story-kitchen-dog.png",
    imageAlt: "Dog sitting calmly in a sunlit home",
  },
];
