import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import CartPreview from "@/components/cart-preview";

export const metadata: Metadata = {
  title: "Treat Box Preview | FetchBox",
  description: "Review your FetchBox treat box. Preview only; no payment or checkout.",
};

export default function CartPage() {
  return (
    <main>
      <PageIntro
        eyebrow="Your treat box"
        title="A little treat"
        accent="preview."
        description="Review the treats you’ve added. This is a preview only—there are no prices, payment, or checkout."
        tone="lavender"
        image={{
          src: "/assets/images/community-milo-beagle.png",
          alt: "Dog leaning into a yellow bowl at treat time",
        }}
      />
      <CartPreview />
    </main>
  );
}
