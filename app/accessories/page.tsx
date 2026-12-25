import type { Metadata } from "next";
import AccessoriesSection from "@/components/accessories-section";
import ContactCta from "@/components/contact-cta";
import PageIntro from "@/components/page-intro";

export const metadata: Metadata = {
  title: "Pet Accessories | FetchBox",
  description:
    "Explore FetchBox Pet Accessories categories: Dog Bedding, Walk Essentials, Dog Toys, Dog Clothing & Accessories, Dog Bowls & Dining, and Dog Travel.",
};

export default function AccessoriesPage() {
  return (
    <main>
      <PageIntro
        eyebrow="FetchBox Accessories"
        title="Everyday gear"
        accent="beyond the bowl."
        description="Explore our upcoming FetchBox Pet Accessories range across six categories—designed to grow with your dog’s daily routine."
        tone="lavender"
        image={{
          src: "/assets/images/community-coco-golden.png",
          alt: "Dog sitting outdoors in golden-hour sunlight",
        }}
      />
      <AccessoriesSection showHeaderCta={false} />
      <ContactCta />
    </main>
  );
}
