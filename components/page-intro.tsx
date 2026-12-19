import Image from "next/image";
import { SplitText } from "@/components/reactbits";
import styles from "./page-intro.module.css";

type PageIntroProps = {
  eyebrow: string;
  title: string;
  accent?: string;
  description: string;
  tone?: "cream" | "lavender" | "sky" | "coral" | "yellow" | "tangerine";
  image?: {
    src: string;
    alt: string;
  };
};

export default function PageIntro({
  eyebrow,
  title,
  accent,
  description,
  tone = "cream",
  image,
}: PageIntroProps) {
  return (
    <section className={`${styles.section} ${styles[tone]}`}>
      <div
        className={`${styles.inner} ${image ? styles.withImage : ""} section-wrap`}
      >
        <div className={styles.copy}>
          <span className="eyebrow">{eyebrow}</span>
          <h1 className="display-heading">
            <SplitText
              text={title}
              tag="span"
              className={styles.titleLine}
              splitType="words"
              effect="rise"
              trigger="view"
              duration={0.85}
              staggerFrom="center"
            />
            {accent && (
              <>
                <br />
                <SplitText
                  text={accent}
                  tag="span"
                  className={styles.accentLine}
                  splitType="words"
                  effect="rise"
                  trigger="view"
                  duration={0.85}
                  delay={80}
                  staggerFrom="center"
                />
              </>
            )}
          </h1>
          <p>{description}</p>
        </div>

        {image ? (
          <div className={styles.photoFrame}>
            <Image
              src={image.src}
              alt={image.alt}
              width={900}
              height={720}
              priority
              sizes="(max-width: 860px) 92vw, 440px"
              className={styles.photo}
            />
          </div>
        ) : (
          <span className={styles.spark} aria-hidden="true">
            ✳
          </span>
        )}
      </div>
    </section>
  );
}
