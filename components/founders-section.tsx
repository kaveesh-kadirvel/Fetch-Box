"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, type PointerEvent } from "react";
import Reveal from "@/components/reveal";
import { founders, togetherSection } from "@/lib/brand-content";
import styles from "./founders-section.module.css";

export default function FoundersSection({
  compact = false,
}: {
  compact?: boolean;
}) {
  const [pinnedId, setPinnedId] = useState<string | null>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  function handleToggle(id: string) {
    setPinnedId((current) => (current === id ? null : id));
  }

  function handlePointerEnter(id: string, event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse") {
      setHoveredId(id);
    }
  }

  function handlePointerLeave(id: string, event: PointerEvent<HTMLButtonElement>) {
    if (event.pointerType === "mouse") {
      setHoveredId((current) => (current === id ? null : current));
    }
  }

  return (
    <section
      className={styles.section}
      id="founders"
      aria-labelledby="founders-title"
    >
      <div className="section-wrap">
        <div className={styles.header}>
          <Reveal>
            <span className="eyebrow">The Founders</span>
            <h2 className="display-heading" id="founders-title">
              The people behind
              <br />
              <span>FetchBox.</span>
            </h2>
          </Reveal>
          {compact && (
            <Link className={styles.storyLink} href="/story">
              Read Our Story <span aria-hidden="true">↗</span>
            </Link>
          )}
        </div>

        <div className={styles.grid}>
          {founders.map((founder, idx) => {
            const isExpanded = pinnedId === founder.id || hoveredId === founder.id;
            const bioId = `founder-bio-${founder.id}`;

            return (
              <Reveal key={founder.id} delay={idx * 0.1} className={styles.cardWrap}>
                <button
                  type="button"
                  className={`${styles.card} ${styles[founder.accent]}`}
                  data-expanded={isExpanded ? "true" : "false"}
                  aria-expanded={isExpanded}
                  aria-controls={bioId}
                  onClick={() => handleToggle(founder.id)}
                  onPointerEnter={(event) => handlePointerEnter(founder.id, event)}
                  onPointerLeave={(event) => handlePointerLeave(founder.id, event)}
                >
                  <div className={styles.portraitWrap}>
                    <Image
                      src={founder.portrait}
                      alt={founder.portraitAlt}
                      sizes="(max-width: 768px) 90vw, 460px"
                      className={styles.portrait}
                    />
                  </div>
                  <div className={styles.info}>
                    <span className={styles.role}>{founder.role}</span>
                    <span className={styles.name}>{founder.name}</span>
                    <span className={styles.hint} aria-hidden="true">
                      {isExpanded ? "Hide story ↑" : "Read story ↓"}
                    </span>

                    <div
                      id={bioId}
                      className={styles.bioCollapse}
                      aria-hidden={!isExpanded}
                    >
                      <div className={styles.bioInner}>
                        <div className={styles.bioGroup}>
                          {founder.paragraphs.map((paragraph, pIdx) => (
                            <p className={styles.bio} key={pIdx}>
                              {paragraph}
                            </p>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </button>
              </Reveal>
            );
          })}
        </div>

        {!compact && (
          <Reveal className={styles.togetherWrap} delay={0.14}>
            <article className={styles.togetherCard} aria-labelledby="together-title">
              <div className={styles.togetherCopy}>
                <span className="eyebrow">{togetherSection.eyebrow}</span>
                <h3 className="display-heading" id="together-title">
                  {togetherSection.heading}
                </h3>
                <div className={styles.togetherBody}>
                  {togetherSection.paragraphs.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className={styles.togetherTaglineBox}>
                <span className={styles.togetherSpark} aria-hidden="true">
                  ✳
                </span>
                <p className={styles.togetherTagline} lang="ta">
                  {togetherSection.tagline}
                </p>
                <span className={styles.togetherSub}>
                  A little treat, a lot of love.
                </span>
              </div>
            </article>
          </Reveal>
        )}
      </div>
    </section>
  );
}
