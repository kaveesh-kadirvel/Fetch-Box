import type { Metadata } from "next";
import PageIntro from "@/components/page-intro";
import ContactForm from "@/components/contact-form";

export const metadata: Metadata = {
  title: "Contact FetchBox | FetchBox",
  description:
    "Draft a message using the FetchBox contact preview. Messages are not sent until delivery is configured.",
};

export default function ContactPage() {
  return (
    <main>
      <PageIntro
        eyebrow="A little hello"
        title="Got a question?"
        accent="We're all ears."
        description="Use the form to draft a message. Contact delivery is not connected yet, so your message will not be sent."
        tone="tangerine"
        image={{
          src: "/assets/images/hero-dog.png",
          alt: "Three happy dogs sitting together in a sunlit studio",
        }}
      />
      <ContactForm />
    </main>
  );
}
