"use client";

import Image from "next/image";
import { useState, type FormEvent } from "react";
import Reveal from "@/components/reveal";
import styles from "./contact-form.module.css";

export default function ContactForm() {
  const [status, setStatus] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus(
      "Your message has not been sent. FetchBox contact delivery is not configured yet.",
    );
  }

  return (
    <section className={styles.section}>
      <div className={`${styles.inner} section-wrap`}>
        <Reveal className={styles.aside}>
          <span className="eyebrow">Talk treats with us</span>
          <h2 className="display-heading">
            Say hello,
            <br />
            <span>the FetchBox way.</span>
          </h2>
          <p>
            This form is a preview only. Nothing you enter is saved or sent.
            Please don’t include sensitive information.
          </p>
          <div className={styles.photoCard}>
            <Image
              src="/assets/images/community-coco-golden.png"
              alt="Dog sitting outdoors in golden-hour sunlight"
              width={900}
              height={680}
              sizes="(max-width: 820px) 92vw, 420px"
              className={styles.photo}
            />
          </div>
        </Reveal>
        <form className={styles.form} onSubmit={handleSubmit}>
          <label>
            Your name
            <input name="name" autoComplete="name" required />
          </label>
          <label>
            Your email
            <input
              name="email"
              type="email"
              autoComplete="email"
              required
            />
          </label>
          <label>
            Your message
            <textarea name="message" rows={5} required />
          </label>
          <button type="submit" data-cursor="SEND">
            Review message
          </button>
          <p className={styles.status} role="status" aria-live="polite">
            {status}
          </p>
        </form>
      </div>
    </section>
  );
}
