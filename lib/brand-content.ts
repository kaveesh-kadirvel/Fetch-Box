import type { StaticImageData } from "next/image";
import sinthuPortrait from "@/FOUNDER SINTHU SUDARSHAN.png";
import sudarshanPortrait from "@/FOUNDER SUDARSHAN BOOPATHY.png";

export type FounderProfile = {
  id: string;
  name: string;
  role: string;
  bio: string;
  bioStatus: "confirmed" | "awaiting-founder";
  portrait: StaticImageData;
  portraitAlt: string;
  accent: "coral" | "sky";
};

/**
 * Founder profiles.
 * Replace `bio` and set `bioStatus: "confirmed"` once founder-approved biographies are provided.
 */
export const founders: FounderProfile[] = [
  {
    id: "sudarshan-boopathy",
    name: "SUDARSHAN BOOPATHY",
    role: "Co-Founder · FetchBox",
    bio: "Founder biography awaiting founder confirmation. Update this copy in lib/brand-content.ts before final launch.",
    bioStatus: "awaiting-founder",
    portrait: sudarshanPortrait,
    portraitAlt: "Portrait of FetchBox Co-Founder Sudarshan Boopathy",
    accent: "sky",
  },
  {
    id: "sinthu-sudarshan",
    name: "SINTHU SUDARSHAN",
    role: "Co-Founder · FetchBox",
    bio: "Founder biography awaiting founder confirmation. Update this copy in lib/brand-content.ts before final launch.",
    bioStatus: "awaiting-founder",
    portrait: sinthuPortrait,
    portraitAlt: "Portrait of FetchBox Co-Founder Sinthu Sudarshan",
    accent: "coral",
  },
];

export type TestimonialSlot = {
  id: string;
  customerName: string;
  petName: string;
  quote: string;
  rating: number | null;
  status: "awaiting-founder" | "confirmed";
  accent: "yellow" | "sky" | "lavender";
};

/**
 * Customer testimonials.
 * Currently holds clearly labelled editable placeholder slots awaiting founder-approved reviews.
 */
export const testimonials: TestimonialSlot[] = [
  {
    id: "slot-1",
    customerName: "Founder-Approved Review Slot 01",
    petName: "Pet Parent & Dog",
    quote:
      "Awaiting verified customer review. Add approved testimonial copy and rating in lib/brand-content.ts.",
    rating: null,
    status: "awaiting-founder",
    accent: "yellow",
  },
  {
    id: "slot-2",
    customerName: "Founder-Approved Review Slot 02",
    petName: "Pet Parent & Dog",
    quote:
      "Awaiting verified customer review. Add approved testimonial copy and rating in lib/brand-content.ts.",
    rating: null,
    status: "awaiting-founder",
    accent: "sky",
  },
  {
    id: "slot-3",
    customerName: "Founder-Approved Review Slot 03",
    petName: "Pet Parent & Dog",
    quote:
      "Awaiting verified customer review. Add approved testimonial copy and rating in lib/brand-content.ts.",
    rating: null,
    status: "awaiting-founder",
    accent: "lavender",
  },
];
