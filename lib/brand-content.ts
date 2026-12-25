import type { StaticImageData } from "next/image";
import sinthuPortrait from "@/FOUNDER SINTHU SUDARSHAN.png";
import sudarshanPortrait from "@/FOUNDER SUDARSHAN BOOPATHY.png";

export type FounderProfile = {
  id: string;
  name: string;
  role: string;
  paragraphs: string[];
  bioStatus: "confirmed" | "awaiting-founder";
  portrait: StaticImageData;
  portraitAlt: string;
  accent: "coral" | "sky";
};

export const founders: FounderProfile[] = [
  {
    id: "sudarshan-boopathy",
    name: "SUDARSHAN BOOPATHY",
    role: "Co-Founder · FetchBox",
    paragraphs: [
      "FetchBox began with a simple belief: our pets deserve the same love and care we give to every member of our family.",
      "As a co-founder of FetchBox, Sudarshan is part of a journey to make treat time more meaningful. His vision is to build a pet brand that puts honesty, quality and the happiness of pets first.",
      "From freshly prepared chicken treats to thoughtfully selected pet essentials, he wants every FetchBox product to represent one simple promise — a little treat, a lot of love.",
    ],
    bioStatus: "confirmed",
    portrait: sudarshanPortrait,
    portraitAlt: "Portrait of FetchBox Co-Founder Sudarshan Boopathy",
    accent: "sky",
  },
  {
    id: "sinthu-sudarshan",
    name: "SINTHU SUDARSHAN",
    role: "Co-Founder · FetchBox",
    paragraphs: [
      "Behind every happy pet is someone who wants nothing but the best for them.",
      "As co-founder of FetchBox, Sinthu is part of the shared vision to create a brand that brings together care, quality and the joy of treating our furry companions.",
      "She believes that even the smallest gestures can make our pets feel loved. Through FetchBox, she is helping build a brand where every treat comes with a little more thought, care and affection.",
    ],
    bioStatus: "confirmed",
    portrait: sinthuPortrait,
    portraitAlt: "Portrait of FetchBox Co-Founder Sinthu Sudarshan",
    accent: "coral",
  },
];

export const togetherSection = {
  eyebrow: "Shared Vision",
  heading: "Together, We Are FetchBox",
  paragraphs: [
    "We started FetchBox with one simple thought: showing love doesn't always need words.",
    "It can be a wagging tail, an excited little jump, or the happiness of receiving a favourite treat.",
    "We want to make those little moments special with freshly cooked, dehydrated treats and thoughtfully chosen pet essentials.",
  ],
  tagline: "Anbu kaatta vaartha venam… oru treat podhum!",
} as const;

export type TestimonialSlot = {
  id: string;
  customerName: string;
  petName: string;
  avatar: string;
  avatarAlt: string;
  quote: string;
  rating: number | null;
  status: "awaiting-founder" | "confirmed" | "mock";
  accent: "yellow" | "sky" | "lavender";
};

/**
 * Sample / mock customer testimonials featuring FetchBox dog photography.
 * Replace with founder-approved customer reviews before final production launch.
 */
export const testimonials: TestimonialSlot[] = [
  {
    id: "mock-bruno",
    customerName: "Ananya R.",
    petName: "Bruno · Golden Retriever",
    avatar: "/assets/products/accessories/dog-collars/image-02.png",
    avatarAlt: "Happy golden retriever named Bruno smiling outdoors",
    quote:
      "The moment the jar opens, Bruno comes sprinting from the next room. Easily the highlight of his evening walks!",
    rating: 5,
    status: "mock",
    accent: "yellow",
  },
  {
    id: "mock-milo",
    customerName: "Karthik S.",
    petName: "Milo · Beagle",
    avatar: "/assets/products/accessories/dog-chew-toys/image-02.png",
    avatarAlt: "Playful beagle named Milo relaxing on a rug",
    quote:
      "Milo is usually super picky, so seeing him wait patiently by the treat shelf says everything. Simple, wholesome, and loved.",
    rating: 5,
    status: "mock",
    accent: "sky",
  },
  {
    id: "mock-peanut",
    customerName: "Meera K.",
    petName: "Peanut · Corgi",
    avatar: "/assets/products/accessories/dog-crates-carriers/image-04.png",
    avatarAlt: "Smiling corgi named Peanut sitting comfortably",
    quote:
      "We started using these during training sessions and Peanut picked up every new trick twice as fast. Instant tail wags every time.",
    rating: 5,
    status: "mock",
    accent: "lavender",
  },
];
