import { CurvedLoop } from "@/components/reactbits";
import styles from "./love-marquee.module.css";

export default function LoveMarquee() {
  return (
    <div className={styles.marquee}>
      <div className={styles.track}>
        <CurvedLoop
          marqueeText="Chicken Strips ✳ Chicken Cubes ✳ Freshly cooked ✳ Dehydrated ✳ No added preservatives ✳ A little treat, a lot of love."
          speed={1.5}
          fontSize={42}
          fontWeight={800}
          curveAmount={70}
          shape="wave"
          color="var(--chocolate)"
          separator="✳"
          separatorColor="var(--coral)"
          pauseOnHover
          edgeFade={0.14}
          scrollBoost={0.12}
        />
      </div>
    </div>
  );
}
