"use client";

import { useEffect, useRef, useState } from "react";
import DotStory from "./dots/DotStory";
import styles from "./Story.module.css";

type Step = { n: string; title: string; text: string };

/** Numbered steps on the left; a sticky dot canvas on the right regroups as each step becomes active. */
export default function Story({ title, steps, sources }: { title: string; steps: Step[]; sources: string[] }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLLIElement | null)[]>([]);

  useEffect(() => {
    const els = refs.current.filter(Boolean) as HTMLLIElement[];
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.i));
        }
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 },
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section className={styles.story} aria-labelledby="story-title">
      <div className={styles.inner}>
        <h2 id="story-title" className={styles.title}>{title}</h2>
        <div className={styles.layout}>
          <ol className={styles.steps}>
            {steps.map((s, i) => (
              <li
                key={s.n}
                data-i={i}
                ref={(el) => {
                  refs.current[i] = el;
                }}
                className={`${styles.step} ${i === active ? styles.current : ""}`}
              >
                <span className={styles.num}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </li>
            ))}
          </ol>
          <div className={styles.stage} aria-hidden="true">
            <div className={styles.canvasBox}>
              <DotStory stage={active} labels={sources} />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
