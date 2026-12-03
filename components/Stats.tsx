"use client";

import { useEffect, useRef, useState } from "react";
import styles from "./Stats.module.css";

type Item = { label: string; value: number };

function CountUp({ value, locale, run }: { value: number; locale: string; run: boolean }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(value);
      return;
    }
    const start = performance.now();
    const dur = 1400;
    let raf = 0;
    const tick = (now: number) => {
      const p = Math.min(1, (now - start) / dur);
      setN(Math.round(value * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [run, value]);
  // Final value is rendered for crawlers and screen readers via aria-label.
  return <span aria-label={value.toLocaleString(locale)}>{(run ? n : 0).toLocaleString(locale)}</span>;
}

export default function Stats({
  title,
  items,
  coverage,
  scope,
  locale,
}: {
  title: string;
  items: Item[];
  coverage: string;
  scope: string;
  locale: string;
}) {
  const ref = useRef<HTMLElement>(null);
  const [run, setRun] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setRun(true);
        io.disconnect();
      }
    }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <section ref={ref} className={styles.stats} aria-labelledby="stats-title">
      <div className={styles.inner}>
        <h2 id="stats-title" className={styles.title}>{title}</h2>
        <dl className={styles.grid}>
          {items.map((it) => (
            <div key={it.label} className={styles.item}>
              <dd className={styles.value}><CountUp value={it.value} locale={locale} run={run} /></dd>
              <dt className={styles.label}>{it.label}</dt>
            </div>
          ))}
        </dl>
        <p className={styles.note}>{coverage}. {scope}</p>
      </div>
    </section>
  );
}
