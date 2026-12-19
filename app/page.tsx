import Hero from "@/components/hero";
import ProductCollection from "@/components/product-collection";
import SimplePromise from "@/components/simple-promise";
import Story from "@/components/story";
import CinematicBand from "@/components/cinematic-band";
import HorizontalStory from "@/components/horizontal-story";
import LoveMarquee from "@/components/love-marquee";
import ContactCta from "@/components/contact-cta";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <ProductCollection />
      <SimplePromise />
      <Story />
      <CinematicBand />
      <HorizontalStory />
      <LoveMarquee />
      <ContactCta />
    </main>
  );
}
