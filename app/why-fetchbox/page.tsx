import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import CinematicBand from "@/components/cinematic-band";
import SimplePromise from "@/components/simple-promise";
import WhyFetchBox from "@/components/why-fetchbox";

export const metadata: Metadata = {
  title: "Why FetchBox | FetchBox",
  description:
    "Two chicken treats, freshly cooked and dehydrated, with no added preservatives.",
};

export default function WhyFetchBoxPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Our values"
        title="How we think"
        accent="about treats."
        description="Two playful shapes and a clear preparation story. No extra claims, just the details we can stand behind."
        tone="sky"
        image={{
          src: "/assets/images/story-kitchen-dog.png",
          alt: "Dog sitting happily in a sunlit kitchen next to a yellow bowl",
        }}
      />
      <WhyFetchBox />
      <CinematicBand />
      <SimplePromise />
    </main>
  );
}
