import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import SimplePromise from "@/components/simple-promise";
import IngredientTransparency from "@/components/ingredient-transparency";

export const metadata: Metadata = {
  title: "Ingredients & Preparation | FetchBox",
  description:
    "What FetchBox can confirm about its chicken treats and their preparation.",
};

export default function IngredientsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Ingredients & preparation"
        title="Clear about"
        accent="what we know."
        description="Chicken Strips and Chicken Cubes are freshly cooked and dehydrated. Here is what we can confirm—and where we will not guess."
        tone="yellow"
        image={{
          src: "/assets/images/community-milo-beagle.png",
          alt: "Dog enjoying treats from a bright yellow ceramic bowl",
        }}
      />
      <SimplePromise />
      <IngredientTransparency />
    </main>
  );
}
