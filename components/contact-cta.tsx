"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import Reveal from "@/components/reveal";
import { Magnet, StickerPeel } from "@/components/reactbits";
import styles from "./contact-cta.module.css";

export default function ContactCta() {
  const artRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".cta-woof-bubble",
        { y: 4, rotation: 6 },
        {
          y: -8,
          rotation: 13,
          duration: 2.3,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
        },
      );
    },
    { scope: artRef },
  );

  return (
    <section className={styles.section} id="contact">
      <Reveal className={styles.card}>
        <div className={styles.copy}>
          <span className="eyebrow">A little hello</span>
          <h2 className="display-heading">
            Got a question?
            <br />
            <span>We’re all ears.</span>
          </h2>
          <p>
            Use the contact form to draft a message. Contact delivery is not
            configured yet, so your message will not be sent.
          </p>
          <Magnet padding={30} magnetStrength={1.5} maxOffset={9}>
            <Link className={styles.button} href="/contact" data-cursor="SEND">
              Say hello <span aria-hidden="true">↗</span>
            </Link>
          </Magnet>
        </div>
        <div ref={artRef} className={styles.art}>
          <div className={styles.photoFrame} data-cursor="PURE">
            <Image
              src="/assets/images/story-kitchen-dog.png"
              alt="Dog waiting happily beside a sunlit kitchen table"
              width={900}
              height={720}
              sizes="(max-width: 760px) 88vw, 420px"
              className={styles.photo}
            />
          </div>
          <div className={`${styles.bubble} cta-woof-bubble`} aria-hidden="true">
            woof!
          </div>
          <StickerPeel
            className={styles.peel}
            imageSrc="/reactbits/sticker-paw.svg"
            width={72}
            rotate={-0.12}
            peelBackHoverPct={30}
            peelBackActivePct={46}
            initialPosition={{ x: 16, y: 16 }}
            intro
          />
        </div>
      </Reveal>
    </section>
  );
}
