import Link from "next/link";
import Reveal from "@/components/reveal";
import HeroVisual from "@/components/hero-visual";
import { Magnet, RotatingText, SplitText } from "@/components/reactbits";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section className={styles.hero} id="top">
      <div className={`${styles.inner} section-wrap`}>
        <div className={styles.copy}>
          <Reveal>
            <span className={`eyebrow ${styles.eyebrow}`}>
              Dehydrated chicken treats ·
              <RotatingText
                texts={["big love.", "no preservatives."]}
                className={styles.rotating}
                rotationInterval={2800}
                effect="slide"
                pauseOnHover
              />
            </span>
            <h1 className="display-heading">
              <SplitText
                text="Real chicken."
                tag="span"
                className={styles.titleLine}
                splitType="words"
                effect="rise"
                trigger="load"
                duration={0.85}
                staggerFrom="center"
              />
              <br />
              <SplitText
                text="Little treats,"
                tag="span"
                className={`${styles.titleLine} ${styles.accent}`}
                splitType="words"
                effect="rise"
                trigger="load"
                duration={0.85}
                delay={80}
                staggerFrom="center"
              />{" "}
              <SplitText
                text="big love."
                tag="span"
                className={styles.titleLine}
                splitType="words"
                effect="rise"
                trigger="load"
                duration={0.85}
                delay={140}
                staggerFrom="center"
              />
            </h1>
            <p className={styles.intro}>
              Freshly cooked and dehydrated Chicken Strips &amp; Chicken Cubes,
              with no added preservatives—plus two quail treats coming soon.
            </p>
            <div className={styles.ctaRow}>
              <Magnet padding={24} magnetStrength={1.5} maxOffset={8}>
                <Link className={styles.button} href="/products" data-cursor="SHOP">
                  Explore Our Treats <span aria-hidden="true">↗</span>
                </Link>
              </Magnet>
              <Link className={styles.secondaryButton} href="/story" data-cursor="STORY">
                Our Story
              </Link>
            </div>
            <div className={styles.promiseRow}>
              <span className={styles.promisePill}>
                <span aria-hidden="true">✳</span> Freshly cooked
              </span>
              <span className={styles.promisePill}>
                <span aria-hidden="true">✳</span> Dehydrated
              </span>
              <span className={styles.promisePill}>
                <span aria-hidden="true">✳</span> No added preservatives
              </span>
            </div>
          </Reveal>
        </div>
        <div className={styles.art}>
          <HeroVisual />
        </div>
      </div>
      <div
        className={styles.ticker}
        role="group"
        aria-label="Chicken Strips, Chicken Cubes, Whole Quail Treats and Quail Portions"
      >
        <div className={styles.tickerTrack} aria-hidden="true">
          {Array.from({ length: 4 }, (_, index) => (
            <span className={styles.tickerItem} key={index}>
              CHICKEN STRIPS <i>✳</i> CHICKEN CUBES <i>✳</i> WHOLE QUAIL TREATS
              (COMING SOON) <i>✳</i> QUAIL PORTIONS (COMING SOON) <i>✳</i>
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
