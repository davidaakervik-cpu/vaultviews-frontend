"use client";

import { useActionState } from "react";
import { signIn, type LoginState } from "./actions";
import styles from "./login.module.css";

const initialState: LoginState = { status: "idle", message: "" };

export default function LoginForm() {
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
      <label htmlFor="email" className={styles.label}>
        Email
      </label>
      <input
        id="email"
        name="email"
        type="email"
        autoComplete="email"
        placeholder="you@company.com"
        required
        className={styles.input}
      />
      <button type="submit" disabled={pending} className={styles.button}>
        {pending ? "Sending…" : "Send sign-in link"}
      </button>
      {state.status === "error" && (
        <p className={styles.error} role="alert">
          {state.message}
        </p>
      )}
    </form>
  );
}
