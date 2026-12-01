import Link from "next/link";
import LoginForm from "./LoginForm";
import styles from "./login.module.css";

export const metadata = { title: "Sign in | VaultViews" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;

  return (
    <main className={styles.wrap}>
      <div className={styles.card}>
        <Link href="/" className={styles.brand}>
          VaultViews
        </Link>
        <h1 className={styles.title}>Sign in</h1>
        <p className={styles.lead}>Enter your email and we will send you a one-time sign-in link.</p>

        {error === "link" && (
          <p className={styles.error} role="alert">
            That link is invalid or has expired. Request a new one below.
          </p>
        )}

        <LoginForm />

        <p className={styles.foot}>Access is by invitation.</p>
      </div>
    </main>
  );
}
