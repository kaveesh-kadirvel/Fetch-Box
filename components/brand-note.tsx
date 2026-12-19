import Reveal from "@/components/reveal";
import styles from "./brand-note.module.css";

export default function BrandNote() {
  return (
    <section className={styles.section}>
      <Reveal className={styles.note}>
        <span className={styles.heart} aria-hidden="true">
          ♥
        </span>
        <p className={styles.english}>A little treat, a lot of love.</p>
        <p className={styles.tamil} lang="ta">
          Anbu kaatta vaartha venam… oru treat podhum!
        </p>
      </Reveal>
    </section>
  );
}
