import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import FoundersSection from "@/components/founders-section";
import HorizontalStory from "@/components/horizontal-story";
import Story from "@/components/story";
import Lifestyle from "@/components/lifestyle";
import BrandNote from "@/components/brand-note";

export const metadata: Metadata = {
  title: "Our Story | FetchBox",
  description:
    "Meet the FetchBox founders and explore the everyday love between you and your dog.",
};

export default function StoryPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Our story"
        title="A little love"
        accent="every day."
        description="A little treat, a lot of love. FetchBox is here for the everyday moments you share with your dog."
        tone="coral"
        image={{
          src: "/assets/images/community-coco-golden.png",
          alt: "Dog sitting outdoors in warm golden-hour sunlight",
        }}
      />
      <FoundersSection />
      <Story treatsHref="/products" tone="sky" />
      <HorizontalStory />
      <Lifestyle treatsHref="/products" />
      <BrandNote />
    </main>
  );
}

