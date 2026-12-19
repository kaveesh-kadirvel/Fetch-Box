"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { GlareHover, TextPressure, TiltedCard } from "@/components/reactbits";
import styles from "./hero.module.css";

export default function HeroVisual() {
  const scene = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        ".hero-product-card",
        { y: 14, opacity: 0.9 },
        {
          y: 0,
          opacity: 1,
          duration: 0.75,
          stagger: 0.12,
          ease: "power3.out",
        },
      );

      gsap.fromTo(
        ".hero-sticker",
        { y: 4, rotation: 8 },
        {
          y: -6,
          rotation: 13,
          duration: 2.6,
          ease: "sine.inOut",
          repeat: -1,
          yoyo: true,
          delay: 0.25,
        },
      );
    },
    { scope: scene },
  );

  return (
    <div ref={scene} className={styles.visualStage}>
      <div className={styles.backdropBlob} aria-hidden="true" />
      <div className={styles.pressure} aria-hidden="true">
        <TextPressure
          text="WOOF!"
          tag="span"
          fontFamily="Bricolage Grotesque"
          fontUrl=""
          textColor="#40271D"
          pressureColor="#F47F70"
          minFontSize={22}
          idle="none"
        />
      </div>

      <div className={styles.productDuo}>
        <Link
          href="/products/chicken-strips"
          className={`${styles.heroCard} ${styles.cardStrips} hero-product-card`}
          data-cursor="STRIPS"
        >
          <GlareHover
            width="100%"
            height="100%"
            borderRadius="24px"
            borderColor="transparent"
            background="transparent"
            glareColor="#FFF8E9"
            glareOpacity={0.25}
            mode="hover"
          >
            <TiltedCard
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={6}
              scaleOnHover={1.03}
              glare={0.14}
              radius={20}
              floating={false}
              gyroscope={false}
            >
              <div className={styles.heroCardInner}>
                <Image
                  src="/assets/products/chicken-strips.jpg"
                  alt="Dehydrated Chicken Strips"
                  width={640}
                  height={640}
                  priority
                  sizes="(max-width: 860px) 44vw, 240px"
                  className={styles.heroProductImg}
                />
                <span className={styles.heroCardTag}>01 · Chicken Strips</span>
              </div>
            </TiltedCard>
          </GlareHover>
        </Link>

        <Link
          href="/products/chicken-cubes"
          className={`${styles.heroCard} ${styles.cardCubes} hero-product-card`}
          data-cursor="CUBES"
        >
          <GlareHover
            width="100%"
            height="100%"
            borderRadius="24px"
            borderColor="transparent"
            background="transparent"
            glareColor="#FFF8E9"
            glareOpacity={0.25}
            mode="hover"
          >
            <TiltedCard
              containerHeight="100%"
              containerWidth="100%"
              imageHeight="100%"
              imageWidth="100%"
              rotateAmplitude={6}
              scaleOnHover={1.03}
              glare={0.14}
              radius={20}
              floating={false}
              gyroscope={false}
            >
              <div className={styles.heroCardInner}>
                <Image
                  src="/assets/products/chicken-cubes.jpg"
                  alt="Dehydrated Chicken Cubes"
                  width={640}
                  height={640}
                  priority
                  sizes="(max-width: 860px) 44vw, 240px"
                  className={styles.heroProductImg}
                />
                <span className={styles.heroCardTag}>02 · Chicken Cubes</span>
              </div>
            </TiltedCard>
          </GlareHover>
        </Link>
      </div>

      <div className={styles.dogCutout}>
        <Image
          src="/assets/images/hero-dog.png"
          alt="Three happy dogs waiting for FetchBox treats"
          width={480}
          height={360}
          sizes="(max-width: 860px) 38vw, 190px"
          className={styles.dogImg}
        />
      </div>

      <span className={`${styles.sticker} hero-sticker`} aria-hidden="true">
        made with
        <br />
        <b>love!</b>
      </span>
    </div>
  );
}
