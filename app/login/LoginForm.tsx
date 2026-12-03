"use client";

import { useActionState } from "react";
import { signIn, verifyCode, type CodeState, type LoginState } from "./actions";
import type { Dict, Lang } from "@/lib/i18n";
import styles from "./login.module.css";

const initialState: LoginState = { status: "idle", message: "" };
const initialCode: CodeState = { status: "idle", message: "" };

export default function LoginForm({ lang, t }: { lang: Lang; t: Dict["login"] }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);
  const [codeState, codeAction, verifying] = useActionState(verifyCode, initialCode);

  if (state.status === "sent" && state.email) {
    return (
      <>
        <p className={styles.success} role="status">
          {state.message}
        </p>
        <form action={codeAction} className={styles.form} style={{ marginTop: 16 }}>
          <input type="hidden" name="lang" value={lang} />
          <input type="hidden" name="email" value={state.email} />
          <label htmlFor="code" className={styles.label}>
            {t.codeLabel}
          </label>
          <input
            id="code"
            name="code"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="[0-9 ]*"
            maxLength={11}
            placeholder={t.codePlaceholder}
            required
            autoFocus
            className={styles.input}
          />
          <button type="submit" disabled={verifying} className={styles.button}>
            {verifying ? t.verifying : t.codeSubmit}
          </button>
          {codeState.status === "error" && (
            <p className={styles.error} role="alert">
              {codeState.message}
            </p>
          )}
        </form>
        <a href={lang === "no" ? "/login?lang=no" : "/login"} className={styles.back}>
          {t.useOther}
        </a>
      </>
    );
  }

  return (
    <form action={formAction} className={styles.form}>
      <input type="hidden" name="lang" value={lang} />
      <label htmlFor="email" className={styles.label}>
        {t.emailLabel}
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder={t.placeholder}
        required
        className={styles.input}
      />
      <button type="submit" disabled={pending} className={styles.button}>
        {pending ? t.sending : t.submit}
      </button>
      {state.status === "error" && (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
