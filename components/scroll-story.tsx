import Image from "next/image";
import Reveal from "@/components/reveal";
import { GradualBlur } from "@/components/reactbits";
import styles from "./scroll-story.module.css";

export default function ScrollStory() {
  return (
    <section className={styles.section} aria-labelledby="scroll-story-title">
      <div className={`${styles.inner} section-wrap`}>
        <Reveal className={styles.copy}>
          <span className="eyebrow">Take a little pause</span>
          <h2 className="display-heading" id="scroll-story-title">
            Love lives
            <br />
            in the little
            <br />
            <span>moments.</span>
          </h2>
          <p>
            The happy hello. The favourite route. The treat-time look.
            FetchBox is made for the everyday moments you share.
          </p>
          <p className={styles.tamil} lang="ta">
            Anbu kaatta vaartha venam… oru treat podhum!
          </p>
        </Reveal>
        <Reveal className={styles.mediaStage} delay={0.12}>
          <Image
            src="/assets/images/hero-dog.png"
            alt="Three happy dogs together in a warm studio"
            width={1200}
            height={900}
            sizes="(max-width: 860px) 92vw, 620px"
            className={styles.stagePhoto}
          />
          <div className={styles.overlayCard}>
            <span className="eyebrow">FetchBox</span>
            <p className={styles.overlayTitle}>Freshly cooked. Then dehydrated.</p>
            <p className={styles.overlayTamil} lang="ta">
              Anbu kaatta vaartha venam… oru treat podhum!
            </p>
          </div>
          <GradualBlur
            position="bottom"
            target="parent"
            height="18%"
            strength={0.6}
            layers={5}
            tint="#40271D"
            zIndex={1}
          />
        </Reveal>
      </div>
    </section>
  );
}
