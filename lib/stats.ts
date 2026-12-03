import { createClient } from "@supabase/supabase-js";

export type DbStats = {
  institutions: number;
  datapoints: number;
  metrics: number;
  first_year: number;
  last_year: number;
  macro_series: number;
};

/** Aggregate counts from public.public_database_stats. Returns null on any failure so the page still renders. */
export async function getStats(): Promise<DbStats | null> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return null;
  try {
    const supabase = createClient(url, key, { auth: { persistSession: false, autoRefreshToken: false } });
    const { data, error } = await supabase.from("public_database_stats").select("*").limit(1).maybeSingle();
    if (error || !data) {
      console.error("[stats] query failed:", error?.message ?? "no row");
      return null;
    }
    return data as DbStats;
  } catch (e) {
    console.error("[stats] exception:", e instanceof Error ? e.message : String(e));
    return null;
  }
}
