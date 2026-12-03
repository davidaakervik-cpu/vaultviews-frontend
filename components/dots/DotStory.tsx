"use client";

import { useEffect, useRef } from "react";
import { fitCanvas, mulberry32, prefersReducedMotion } from "./canvasUtil";

const N = 360;
const GROUPS = 5;
const PER_GROUP = N / GROUPS;
const COLS = 24;
const ROWS_PER_GROUP = PER_GROUP / COLS;
const GROUP_GAP = 0.6;

type RGB = [number, number, number];
const BRASS: RGB = [201, 162, 75];
const STEEL: RGB = [127, 156, 201];
const MIST: RGB = [159, 180, 214];
const SOFT: RGB = [232, 236, 244];
const GROUP_COLORS: RGB[] = [STEEL, BRASS, MIST, STEEL, BRASS];
const SERIES_COLORS: RGB[] = [BRASS, STEEL, SOFT];
const CENTERS: [number, number][] = [
  [0.2, 0.3],
  [0.5, 0.2],
  [0.8, 0.32],
  [0.32, 0.72],
  [0.7, 0.74],
];

type Dot = {
  group: number;
  local: number;
  angle: number;
  rad: number;
  delay: number;
  ease: number;
  size: number;
  x: number;
  y: number;
  col: RGB;
  active: number;
  ready: boolean;
};

function target(d: Dot, stage: number, w: number, h: number): { x: number; y: number; col: RGB } {
  const m = Math.min(w, h);
  const idx = d.group * PER_GROUP + d.local;

  if (stage === 0) {
    // Sources: loose clusters.
    const [cx, cy] = CENTERS[d.group];
    return {
      x: cx * w + Math.cos(d.angle) * d.rad * m * 0.16,
      y: cy * h + Math.sin(d.angle) * d.rad * m * 0.16,
      col: GROUP_COLORS[d.group],
    };
  }

  if (stage === 1) {
    // Structure: a table, one block of rows per source.
    const col = idx % COLS;
    const rowInGroup = Math.floor(d.local / COLS);
    const rowIndex = d.group * (ROWS_PER_GROUP + GROUP_GAP) + rowInGroup;
    const lastRow = (GROUPS - 1) * (ROWS_PER_GROUP + GROUP_GAP) + (ROWS_PER_GROUP - 1);
    const top = 0.1 * h;
    const bottom = 0.9 * h;
    return {
      x: 0.1 * w + (col / (COLS - 1)) * 0.8 * w,
      y: top + (rowIndex / lastRow) * (bottom - top),
      col: GROUP_COLORS[d.group],
    };
  }

  // Analysis: three dotted series.
  const seriesLen = N / 3;
  const s = Math.floor(idx / seriesLen);
  const u = (idx % seriesLen) / (seriesLen - 1);
  const curve =
    s === 0
      ? 0.78 - 0.5 * u + 0.035 * Math.sin(u * 9)
      : s === 1
        ? 0.66 - 0.22 * u + 0.05 * Math.sin(u * 7 + 1)
        : 0.88 - 0.12 * u + 0.03 * Math.sin(u * 11 + 2);
  return { x: (0.08 + 0.84 * u) * w, y: curve * h, col: SERIES_COLORS[s] };
}

/** Sticky storytelling canvas: the same dots regroup as the active step changes. */
export default function DotStory({ stage, labels }: { stage: number; labels: string[] }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef(stage);
  const changedAt = useRef(0);
  const drawRef = useRef<((now: number) => void) | null>(null);
  const labelsRef = useRef(labels);

  useEffect(() => {
    labelsRef.current = labels;
  }, [labels]);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;

    const rand = mulberry32(42);
    const dots: Dot[] = Array.from({ length: N }, (_, i) => ({
      group: Math.floor(i / PER_GROUP),
      local: i % PER_GROUP,
      angle: rand() * Math.PI * 2,
      rad: Math.sqrt(rand()),
      delay: rand() * 0.5,
      ease: 0.035 + rand() * 0.05,
      size: 1.6 + rand() * 1.6,
      x: 0,
      y: 0,
      col: STEEL,
      active: stageRef.current,
      ready: false,
    }));

    const reduced = prefersReducedMotion();
    let labelAlpha = stageRef.current === 0 ? 1 : 0;
    let raf = 0;
    let visible = true;

    function draw(now: number) {
      const { ctx, w, h } = fitCanvas(canvas!);
      ctx.clearRect(0, 0, w, h);
      const current = stageRef.current;
      const elapsed = (now - changedAt.current) / 1000;
      const m = Math.min(w, h);

      for (const d of dots) {
        if (d.active !== current && (reduced || elapsed >= d.delay)) d.active = current;
        const tg = target(d, d.active, w, h);

        if (!d.ready || reduced) {
          d.x = tg.x;
          d.y = tg.y;
          d.col = tg.col;
          d.ready = true;
        } else {
          d.x += (tg.x - d.x) * d.ease;
          d.y += (tg.y - d.y) * d.ease;
          d.col = [
            d.col[0] + (tg.col[0] - d.col[0]) * 0.08,
            d.col[1] + (tg.col[1] - d.col[1]) * 0.08,
            d.col[2] + (tg.col[2] - d.col[2]) * 0.08,
          ];
        }

        ctx.fillStyle = `rgb(${Math.round(d.col[0])},${Math.round(d.col[1])},${Math.round(d.col[2])})`;
        ctx.globalAlpha = 0.92;
        ctx.beginPath();
        ctx.arc(d.x, d.y, d.size, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;

      const goal = current === 0 ? 1 : 0;
      labelAlpha = reduced ? goal : labelAlpha + (goal - labelAlpha) * 0.1;
      if (labelAlpha > 0.02) {
        ctx.font = "13px ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif";
        ctx.textAlign = "center";
        ctx.fillStyle = `rgba(154,167,191,${labelAlpha})`;
        CENTERS.forEach(([cx, cy], g) => {
          const label = labelsRef.current[g];
          if (label) ctx.fillText(label, cx * w, cy * h + m * 0.16 + 20);
        });
      }
    }

    drawRef.current = draw;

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
      drawRef.current = null;
      cancelAnimationFrame(raf);
      io.disconnect();
      ro.disconnect();
    };
  }, []);

  useEffect(() => {
    stageRef.current = stage;
    changedAt.current = performance.now();
    // With reduced motion there is no animation loop, so redraw once.
    if (prefersReducedMotion()) drawRef.current?.(performance.now());
  }, [stage]);

  return <canvas ref={ref} style={{ display: "block", width: "100%", height: "100%" }} />;
}
