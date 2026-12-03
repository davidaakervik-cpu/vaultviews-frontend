"use client";

import { useEffect, useRef } from "react";
import styles from "./Reveal.module.css";

/** Text whose words go from dim to bright as the block scrolls through the viewport. */
export default function Reveal({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const words = Array.from(el.querySelectorAll<HTMLElement>("[data-w]"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      words.forEach((w) => w.classList.add(styles.on));
      return;
    }

    let raf = 0;
    function update() {
      raf = 0;
      const rect = el!.getBoundingClientRect();
      const vh = window.innerHeight;
      // 0 when the block enters at the bottom, 1 when its top has reached 30% of the viewport.
      const start = vh * 0.9;
      const end = vh * 0.3;
      const p = Math.min(1, Math.max(0, (start - rect.top) / (start - end + rect.height * 0.6)));
      const lit = Math.round(p * words.length);
      words.forEach((w, i) => w.classList.toggle(styles.on, i < lit));
    }
    function onScroll() {
      if (!raf) raf = requestAnimationFrame(update);
    }
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [text]);

  return (
    <p ref={ref} className={`${styles.reveal} ${className ?? ""}`}>
      {text.split(" ").map((w, i) => (
        <span key={i} data-w className={styles.word}>
          {w}{" "}
        </span>
      ))}
    </p>
  );
}
