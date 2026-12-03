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

export type MacroResult = { rows: MacroRow[] | null; reason?: "env" | "query" | "empty" | "exception"; detail?: string };

/**
 * Reads the public, read-only chart view (public.public_macro_chart_data).
 * Never throws: on failure it returns rows = null and a coarse reason, so the
 * page still renders and the cause shows up in the build log.
 */
export async function getMacroRows(): Promise<MacroResult> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) {
    console.error("[macro] missing NEXT_PUBLIC_SUPABASE_URL or NEXT_PUBLIC_SUPABASE_ANON_KEY");
    return { rows: null, reason: "env" };
  }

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

    if (error) {
      console.error("[macro] query failed:", error.message);
      return { rows: null, reason: "query", detail: String(error.message).slice(0, 160) }; // TEMP-DEBUG
    }
    if (!data || data.length === 0) {
      console.error("[macro] query returned no rows");
      return { rows: null, reason: "empty" };
    }
    return { rows: data.map((r) => ({ ...r, value: Number(r.value) })) as MacroRow[] };
  } catch (e) {
    console.error("[macro] exception:", e instanceof Error ? e.message : String(e));
    return { rows: null, reason: "exception" };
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
