"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import styles from "./pinned-story.module.css";

gsap.registerPlugin(ScrollTrigger);

const moments = [
  {
    number: "01",
    title: "A little treat.",
    note: "A little treat, a lot of love.",
    color: "coral",
  },
  {
    number: "02",
    title: "Freshly cooked.",
    note: "Then dehydrated into Chicken Strips and Chicken Cubes.",
    color: "sky",
  },
  {
    number: "03",
    title: "No added preservatives.",
    note: "Just the everyday moments you share.",
    color: "yellow",
  },
] as const;

export default function PinnedStory() {
  const section = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const element = section.current;
      if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        return;
      }

      const cards = gsap.utils.toArray<HTMLElement>(`.${styles.panel}`, element);
      if (cards.length === 0) return;

      gsap.from(cards, {
        y: 26,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: "power2.out",
        clearProps: "transform,opacity",
        scrollTrigger: {
          trigger: element,
          start: "top 80%",
          once: true,
        },
      });
    },
    { scope: section },
  );

  return (
    <section
      className={styles.section}
      ref={section}
      aria-labelledby="pinned-story-title"
    >
      <div className="section-wrap">
        <div className={styles.heading}>
          <div>
            <span className="eyebrow">The FetchBox feeling</span>
            <h2 className="display-heading" id="pinned-story-title">
              Little moments.
              <br />
              <span>Big love.</span>
            </h2>
          </div>
          <p className={styles.lead}>
            Three simple truths behind every FetchBox pouch—kept clear, warm,
            and honest.
          </p>
        </div>

        <div className={styles.stage}>
          {moments.map((moment) => (
            <article
              className={`${styles.panel} ${styles[moment.color]}`}
              key={moment.number}
            >
              <div className={styles.panelHead}>
                <span className={styles.number}>{moment.number}</span>
                <span className={styles.spark} aria-hidden="true">
                  ✳
                </span>
              </div>
              <h3 className="display-heading">{moment.title}</h3>
              <p>{moment.note}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
