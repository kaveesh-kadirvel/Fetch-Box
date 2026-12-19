import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import ProductDiscovery from "@/components/product-discovery";
import TreatCatalog from "@/components/treat-catalog";
import SimplePromise from "@/components/simple-promise";

export const metadata: Metadata = {
  title: "Treats Shop | FetchBox",
  description:
    "Explore Chicken Strips and Chicken Cubes (freshly cooked and dehydrated), plus upcoming Whole Quail Treats and Quail Portions.",
};

export default function ProductsPage() {
  return (
    <main>
      <PageIntro
        eyebrow="The treat box"
        title="Four treats."
        accent="One honest box."
        description="Chicken Strips and Chicken Cubes are our initial treats, freshly cooked and dehydrated with no added preservatives. Whole Quail Treats and Quail Portions are coming soon."
        tone="lavender"
        image={{
          src: "/assets/images/hero-dog.png",
          alt: "Three happy dogs sitting together in a warm studio",
        }}
      />
      <TreatCatalog />
      <ProductDiscovery />
      <SimplePromise />
    </main>
  );
}
