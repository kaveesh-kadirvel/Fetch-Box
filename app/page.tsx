import Hero from "@/components/hero";
import HumanGradeSection from "@/components/human-grade-section";
import ProductCollection from "@/components/product-collection";
import AccessoriesSection from "@/components/accessories-section";
import WhyFetchBox from "@/components/why-fetchbox";
import SimplePromise from "@/components/simple-promise";
import TestimonialsSection from "@/components/testimonials-section";
import FoundersSection from "@/components/founders-section";
import ContactCta from "@/components/contact-cta";

export default function HomePage() {
  return (
    <main>
      <Hero />
      <HumanGradeSection />
      <ProductCollection />
      <AccessoriesSection />
      <WhyFetchBox />
      <SimplePromise />
      <TestimonialsSection />
      <FoundersSection compact />
      <ContactCta />
    </main>
  );
}
