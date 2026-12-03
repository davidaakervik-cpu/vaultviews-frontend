"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import type { Dict } from "@/lib/i18n";
import styles from "../login/login.module.css";

type Mode =
  | { kind: "loading" }
  | { kind: "enroll"; factorId: string; qr: string; secret: string }
  | { kind: "challenge"; factorId: string }
  | { kind: "error" };

export default function MfaForm({ t }: { t: Dict["mfa"] }) {
  const router = useRouter();
  const [mode, setMode] = useState<Mode>({ kind: "loading" });
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const supabase = createClient();
        const { data: factors, error: listError } = await supabase.auth.mfa.listFactors();
        if (listError) throw listError;

        const verified = factors.totp.find((f) => f.status === "verified");
        if (verified) {
          if (!cancelled) setMode({ kind: "challenge", factorId: verified.id });
          return;
        }

        // Clear out half-finished enrolments before starting a new one.
        for (const f of factors.all.filter((x) => x.factor_type === "totp" && x.status === "unverified")) {
          await supabase.auth.mfa.unenroll({ factorId: f.id });
        }

        const { data, error: enrollError } = await supabase.auth.mfa.enroll({
          factorType: "totp",
          friendlyName: `VaultViews ${new Date().toISOString()}`,
        });
        if (enrollError || !data) throw enrollError ?? new Error("enroll failed");
        if (!cancelled) setMode({ kind: "enroll", factorId: data.id, qr: data.totp.qr_code, secret: data.totp.secret });
      } catch {
        if (!cancelled) setMode({ kind: "error" });
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (mode.kind !== "enroll" && mode.kind !== "challenge") return;
    setBusy(true);
    setError(null);
    const supabase = createClient();
    const { error: verifyError } = await supabase.auth.mfa.challengeAndVerify({
      factorId: mode.factorId,
      code: code.replace(/\s/g, ""),
    });
    if (verifyError) {
      setError(t.invalid);
      setCode("");
      setBusy(false);
      return;
    }
    router.replace("/app");
    router.refresh();
  }

  if (mode.kind === "loading") return <p className={styles.lead}>{t.loading}</p>;
  if (mode.kind === "error") return <p className={styles.error} role="alert">{t.failed}</p>;

  const enrolling = mode.kind === "enroll";

  return (
    <>
      <h1 className={styles.title}>{enrolling ? t.enrollTitle : t.challengeTitle}</h1>
      <p className={styles.lead}>{enrolling ? t.enrollLead : t.challengeLead}</p>

      {mode.kind === "enroll" && (
        <div style={{ margin: "0 0 20px" }}>
          {/* The QR code is an inline SVG data URL returned by Supabase. */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={mode.qr} alt={t.scanAlt} width={176} height={176} style={{ background: "#fff", borderRadius: 10, padding: 8, display: "block" }} />
          <details style={{ marginTop: 12, color: "var(--muted)", fontSize: "0.85rem" }}>
            <summary style={{ cursor: "pointer" }}>{t.manual}</summary>
            <code style={{ display: "block", marginTop: 8, wordBreak: "break-all", color: "var(--text)" }}>{mode.secret}</code>
          </details>
        </div>
      )}

      <form onSubmit={submit} className={styles.form}>
        <label htmlFor="code" className={styles.label}>{t.codeLabel}</label>
        <input
          id="code"
          className={styles.input}
          inputMode="numeric"
          autoComplete="one-time-code"
          pattern="[0-9 ]*"
          maxLength={7}
          placeholder="123456"
          value={code}
          onChange={(e) => setCode(e.target.value)}
          autoFocus
          required
        />
        <button type="submit" className={styles.button} disabled={busy || code.replace(/\s/g, "").length < 6}>
          {busy ? t.verifying : t.verify}
        </button>
        {error && <p className={styles.error} role="alert">{error}</p>}
      </form>
    </>
  );
}
