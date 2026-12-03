"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, mulberry32, prefersReducedMotion } from "./canvasUtil";

const BANDS = 7;
const PER_BAND = 64;

type Dot = { band: number; u: number; r: number; tw: number; brass: boolean; off: number };

/** Hero background: bands of dots drifting up and to the right, like a trend. */
export default function DotFlow() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const rand = mulberry32(7);
    const dots: Dot[] = [];
    for (let b = 0; b < BANDS; b++) {
      for (let k = 0; k < PER_BAND; k++) {
        dots.push({
          band: b,
          u: k / PER_BAND + (rand() - 0.5) * 0.01,
          r: 0.8 + rand() * 2.2,
          tw: rand() * Math.PI * 2,
          brass: rand() < 0.28,
          off: (rand() - 0.5) * 0.05,
        });
      }
    }

    const reduced = prefersReducedMotion();
    const start = performance.now();
    let raf = 0;
    let visible = true;

    function draw(now: number) {
      const { ctx, w, h } = fitCanvas(canvas!);
      ctx.clearRect(0, 0, w, h);
      const t = reduced ? 0 : (now - start) / 1000;

      for (const d of dots) {
        const speed = 0.015 + d.band * 0.004;
        const x = (((d.u + t * speed) % 1) + 1) % 1;
        const base = 0.78 - x * 0.5 + (d.band - BANDS / 2) * 0.075;
        const wave = Math.sin(x * 6.2 + d.band * 0.9 + t * 0.35) * 0.035;
        const y = base + wave + d.off;
        const edge = Math.min(1, x * 6, (1 - x) * 6);
        const twinkle = 0.55 + 0.45 * Math.sin(t * 1.3 + d.tw);

        ctx.globalAlpha = Math.max(0, Math.min(1, edge * twinkle)) * 0.9;
        ctx.fillStyle = d.brass ? "#c9a24b" : "#7f9cc9";
        ctx.beginPath();
        ctx.arc(x * w, y * h, d.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }

    function loop(now: number) {
      draw(now);
      if (!reduced && visible) raf = requestAnimationFrame(loop);
    }

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible && !reduced) {
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(loop);
      }
    });
    io.observe(canvas);

    const ro = new ResizeObserver(() => {
      if (reduced) draw(performance.now());
    });
    ro.observe(canvas);

    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  return <canvas ref={ref} style={{ display: "block", width: "100%", height: "100%" }} />;
}
