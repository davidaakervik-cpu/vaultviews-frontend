"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "./actions";
import type { Dict, Lang } from "@/lib/i18n";
import styles from "./login.module.css";

const initialState: LoginState = { status: "idle", message: "" };

export default function LoginForm({ lang, t }: { lang: Lang; t: Dict["login"] }) {
  const [state, formAction, pending] = useActionState(signIn, initialState);

  if (state.status === "sent") {
    return (
      <p className={styles.success} role="status">
        {state.message}
      </p>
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
