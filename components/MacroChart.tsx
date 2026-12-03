"use client";

import { useMemo, useState, type PointerEvent } from "react";
import styles from "./MacroChart.module.css";

export type ChartPoint = { t: number; v: number };
export type ChartSeries = { id: string; label: string; color: string; points: ChartPoint[] };
type Range = "5y" | "10y" | "all";

export type ChartLabels = {
  period: string;
  series: string;
  latest: string;
  ranges: Record<Range, string>;
  chartAria: string;
};

type Props = {
  title: string;
  description: string;
  series: ChartSeries[];
  unit: string;
  locale: string;
  labels: ChartLabels;
  wide?: boolean;
};

const W = 720;
const H = 320;
const M = { l: 48, r: 16, t: 16, b: 30 };
const YEAR_MS = 365.25 * 24 * 3600 * 1000;
const RANGES: Range[] = ["5y", "10y", "all"];
const RANGE_YEARS: Record<Range, number | null> = { "5y": 5, "10y": 10, all: null };

function niceTicks(min: number, max: number, count = 5): number[] {
  const hi = max === min ? min + 1 : max;
  const raw = (hi - min) / count;
  const mag = Math.pow(10, Math.floor(Math.log10(raw)));
  const norm = raw / mag;
  const step = (norm <= 1 ? 1 : norm <= 2 ? 2 : norm <= 2.5 ? 2.5 : norm <= 5 ? 5 : 10) * mag;
  const start = Math.floor(min / step) * step;
  const end = Math.ceil(hi / step) * step;
  const ticks: number[] = [];
  for (let v = start; v <= end + step / 2; v += step) ticks.push(Number(v.toFixed(6)));
  return ticks;
}

export default function MacroChart({ title, description, series, unit, locale, labels, wide }: Props) {
  const [range, setRange] = useState<Range>("all");
  const [hidden, setHidden] = useState<string[]>([]);
  const [hoverT, setHoverT] = useState<number | null>(null);

  const fmtValue = useMemo(
    () => new Intl.NumberFormat(locale, { minimumFractionDigits: 2, maximumFractionDigits: 2 }),
    [locale],
  );
  const fmtTick = useMemo(() => new Intl.NumberFormat(locale, { maximumFractionDigits: 1 }), [locale]);
  const fmtMonth = useMemo(
    () => new Intl.DateTimeFormat(locale, { month: "short", year: "numeric", timeZone: "UTC" }),
    [locale],
  );

  const withUnit = (text: string) => (unit === "%" ? `${text}%` : `${text} ${unit}`);

  const lookup = useMemo(
    () => new Map(series.map((s) => [s.id, new Map(s.points.map((p) => [p.t, p.v]))])),
    [series],
  );

  const view = useMemo(() => {
    const allT = series.flatMap((s) => s.points.map((p) => p.t));
    if (allT.length === 0) return null;

    const tEnd = Math.max(...allT);
    const years = RANGE_YEARS[range];
    const first = Math.min(...allT);
    const tStart = years === null ? first : Math.max(first, tEnd - years * YEAR_MS);

    const active = series.filter((s) => !hidden.includes(s.id));
    const shown = active.length > 0 ? active : series;
    const visible = shown.map((s) => ({ ...s, points: s.points.filter((p) => p.t >= tStart) }));

    const values = visible.flatMap((s) => s.points.map((p) => p.v));
    if (values.length === 0) return null;

    const ticks = niceTicks(Math.min(0, ...values), Math.max(...values));
    const times = Array.from(new Set(visible.flatMap((s) => s.points.map((p) => p.t)))).sort((a, b) => a - b);

    return { tStart, tEnd, visible, ticks, y0: ticks[0], y1: ticks[ticks.length - 1], times };
  }, [series, range, hidden]);

  if (!view) return null;

  const innerW = W - M.l - M.r;
  const innerH = H - M.t - M.b;
  const x = (t: number) => M.l + ((t - view.tStart) / (view.tEnd - view.tStart || 1)) * innerW;
  const y = (v: number) => M.t + (1 - (v - view.y0) / (view.y1 - view.y0 || 1)) * innerH;

  const spanYears = (view.tEnd - view.tStart) / YEAR_MS;
  const yearStep = spanYears <= 6 ? 1 : spanYears <= 12 ? 2 : 3;
  const xTicks: { t: number; label: string }[] = [];
  for (let yr = new Date(view.tStart).getUTCFullYear(); yr <= new Date(view.tEnd).getUTCFullYear() + 1; yr++) {
    if (yr % yearStep !== 0) continue;
    const t = Date.UTC(yr, 0, 1);
    if (t >= view.tStart && t <= view.tEnd) xTicks.push({ t, label: String(yr) });
  }

  function onMove(e: PointerEvent<SVGRectElement>) {
    if (!view) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const ratio = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    const cursor = view.tStart + ratio * (view.tEnd - view.tStart);
    let best = view.times[0];
    let bestDistance = Infinity;
    for (const t of view.times) {
      const d = Math.abs(t - cursor);
      if (d < bestDistance) {
        best = t;
        bestDistance = d;
      }
    }
    setHoverT(best);
  }

  function toggle(id: string) {
    setHidden((h) => {
      if (h.includes(id)) return h.filter((x) => x !== id);
      return series.length - h.length > 1 ? [...h, id] : h;
    });
  }

  const hoverX = hoverT === null ? null : x(hoverT);

  return (
    <figure className={`${styles.card} ${wide ? styles.wide : ""}`}>
      <figcaption className={styles.head}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.desc}>{description}</p>
      </figcaption>

      <div className={styles.controls}>
        <div className={styles.legend} role="group" aria-label={labels.series}>
          {series.map((s) => {
            const last = s.points[s.points.length - 1];
            const off = hidden.includes(s.id);
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={!off}
                onClick={() => toggle(s.id)}
                className={`${styles.chip} ${off ? styles.chipOff : ""}`}
              >
                <span className={styles.swatch} style={{ background: s.color }} aria-hidden="true" />
                <span>{s.label}</span>
                {last && (
                  <span className={styles.latest}>
                    {labels.latest} {withUnit(fmtValue.format(last.v))}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        <div className={styles.ranges} role="group" aria-label={labels.period}>
          {RANGES.map((r) => (
            <button
              key={r}
              type="button"
              aria-pressed={range === r}
              onClick={() => {
                setRange(r);
                setHoverT(null);
              }}
              className={`${styles.range} ${range === r ? styles.rangeOn : ""}`}
            >
              {labels.ranges[r]}
            </button>
          ))}
        </div>
      </div>

      <div className={styles.plot}>
        <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={labels.chartAria} className={styles.svg}>
          {view.ticks.map((tick) => (
            <g key={tick}>
              <line x1={M.l} x2={W - M.r} y1={y(tick)} y2={y(tick)} className={styles.grid} />
              <text x={M.l - 8} y={y(tick) + 4} textAnchor="end" className={styles.axis}>
                {withUnit(fmtTick.format(tick))}
              </text>
            </g>
          ))}

          {xTicks.map((tick) => (
            <text key={tick.t} x={x(tick.t)} y={H - 8} textAnchor="middle" className={styles.axis}>
              {tick.label}
            </text>
          ))}

          {view.visible.map((s) => (
            <path
              key={s.id}
              d={s.points.map((p, i) => `${i === 0 ? "M" : "L"}${x(p.t).toFixed(1)} ${y(p.v).toFixed(1)}`).join(" ")}
              fill="none"
              stroke={s.color}
              strokeWidth={2.5}
              strokeLinejoin="round"
              strokeLinecap="round"
            />
          ))}

          {hoverT !== null && hoverX !== null && (
            <g>
              <line x1={hoverX} x2={hoverX} y1={M.t} y2={H - M.b} className={styles.cursor} />
              {view.visible.map((s) => {
                const v = lookup.get(s.id)?.get(hoverT);
                return v === undefined ? null : (
                  <circle key={s.id} cx={hoverX} cy={y(v)} r={4.5} fill={s.color} stroke="var(--ink-2)" strokeWidth={2} />
                );
              })}
            </g>
          )}

          <rect
            x={M.l}
            y={M.t}
            width={innerW}
            height={innerH}
            fill="transparent"
            style={{ touchAction: "pan-y" }}
            onPointerMove={onMove}
            onPointerDown={onMove}
            onPointerLeave={() => setHoverT(null)}
          />
        </svg>

        {hoverT !== null && hoverX !== null && (
          <div
            className={styles.tip}
            style={{
              left: `${(hoverX / W) * 100}%`,
              transform: hoverX > W * 0.6 ? "translateX(calc(-100% - 12px))" : "translateX(12px)",
            }}
            role="status"
          >
            <div className={styles.tipDate}>{fmtMonth.format(hoverT)}</div>
            {view.visible.map((s) => {
              const v = lookup.get(s.id)?.get(hoverT);
              return v === undefined ? null : (
                <div key={s.id} className={styles.tipRow}>
                  <span className={styles.swatch} style={{ background: s.color }} aria-hidden="true" />
                  <span className={styles.tipLabel}>{s.label}</span>
                  <span className={styles.tipValue}>{withUnit(fmtValue.format(v))}</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </figure>
  );
}
