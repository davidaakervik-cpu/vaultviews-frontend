import { createClient } from "@supabase/supabase-js";
import type { Lang } from "./i18n";

export const SERIES = {
  nibor: "SSB-10701-RenterNbNibor=01",
  policy: "SSB-10701-RenterNbNibor=02",
  home: "SSB-10729-Utlanstype=04|Sektor=99",
  other: "SSB-10729-Utlanstype=80|Sektor=99",
} as const;

export type MacroRow = {
  series_id: string;
  label_en: string;
  label_no: string;
  period_end: string;
  value: number;
};

export type Point = { t: number; v: number };

/**
 * Reads the public, read-only chart view (public.public_macro_chart_data).
 * Returns null if the data cannot be loaded, so the page still renders.
 */
export async function getMacroRows(): Promise<MacroRow[] | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;

  try {
    const supabase = createClient(url, key, {
      auth: { persistSession: false, autoRefreshToken: false },
      global: {
        // Cache for an hour so the landing page stays static and fast.
        fetch: (input, init) => fetch(input, { ...init, next: { revalidate: 3600 } }),
      },
    });

    const { data, error } = await supabase
      .from("public_macro_chart_data")
      .select("series_id,label_en,label_no,period_end,value")
      .order("period_end", { ascending: true })
      .limit(5000);

    if (error || !data || data.length === 0) return null;
    return data.map((r) => ({ ...r, value: Number(r.value) })) as MacroRow[];
  } catch {
    return null;
  }
}

export function seriesPoints(rows: MacroRow[], id: string): Point[] {
  return rows
    .filter((r) => r.series_id === id)
    .map((r) => ({ t: Date.parse(`${r.period_end}T00:00:00Z`), v: r.value }))
    .sort((a, b) => a.t - b.t);
}

/** Series a minus series b, matched on period, rounded to two decimals. */
export function spreadPoints(rows: MacroRow[], a: string, b: string): Point[] {
  const base = new Map(seriesPoints(rows, b).map((p) => [p.t, p.v]));
  return seriesPoints(rows, a).flatMap((p) => {
    const other = base.get(p.t);
    return other === undefined ? [] : [{ t: p.t, v: Math.round((p.v - other) * 100) / 100 }];
  });
}

export function labelFor(rows: MacroRow[], id: string, lang: Lang): string {
  const row = rows.find((r) => r.series_id === id);
  if (!row) return id;
  return lang === "no" ? row.label_no : row.label_en;
}
