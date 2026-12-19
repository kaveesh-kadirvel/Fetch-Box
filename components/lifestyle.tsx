import Image from "next/image";
import Reveal from "@/components/reveal";
import styles from "./lifestyle.module.css";

export default function Lifestyle({
  treatsHref = "#treats",
}: {
  treatsHref?: string;
}) {
  return (
    <section className={styles.section} id="little-moments">
      <div className={`${styles.inner} section-wrap`}>
        <Reveal className={styles.copy}>
          <span className="eyebrow">Made for the in-between</span>
          <h2 className="display-heading">
            A little
            <br />
            <span>something</span>
            <br />
            for their
            <br />
            big day.
          </h2>
          <p>
            The tiny wins, the muddy walks, the just-because tail wags. Make
            room for a little treat and a lot of love.
          </p>
          <a className={styles.button} href={treatsHref}>
            Pick a treat <span aria-hidden="true">↗</span>
          </a>
        </Reveal>
        <div className={styles.scene}>
          <div className={styles.sceneShape} aria-hidden="true" />
          <div className={styles.photoWrap}>
            <Image
              src="/assets/images/community-coco-golden.png"
              alt="Dog sitting outdoors in warm golden-hour sunlight"
              width={1200}
              height={900}
              sizes="(max-width: 860px) 92vw, 520px"
              className={styles.photo}
            />
          </div>
          <span className={`${styles.sticker} ${styles.stickerOne}`} aria-hidden="true">
            walk
            <br />
            buddy!
          </span>
          <span className={`${styles.sticker} ${styles.stickerTwo}`} aria-hidden="true">
            good
            <br />
            dog
          </span>
          <span className={styles.caption}>little moments, big feelings</span>
        </div>
      </div>
    </section>
  );
}
