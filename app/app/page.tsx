import { redirect } from "next/navigation";
import Logo from "@/components/Logo";
import { createClient } from "@/lib/supabase/server";
import styles from "./app.module.css";

export const metadata = { title: "VaultViews" };

export default async function AppHome() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  // The proxy already redirects, but never rely on it alone.
  if (!user) {
    redirect("/login");
  }

  const meta = (user.user_metadata ?? {}) as Record<string, unknown>;
  const fullName =
    typeof meta.full_name === "string" && meta.full_name.trim()
      ? meta.full_name.trim()
      : typeof meta.name === "string" && meta.name.trim()
        ? meta.name.trim()
        : null;
  const displayName = fullName ?? user.email;

  return (
    <div className={styles.shell}>
      <header className={styles.headerBar}>
        <div className={styles.header}>
        <span className={styles.brand}>
          <Logo height={76} />
        </span>
        <div className={styles.user}>
          <span className={styles.email} title={user.email ?? undefined}>
            {displayName}
          </span>
          <form action="/auth/signout" method="post">
            <button type="submit" className={styles.signout}>
              Sign out
            </button>
          </form>
        </div>
        </div>
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>Analytical engine</h1>
        <p className={styles.lead}>You are signed in. The analytical engine will be built here.</p>
      </main>
    </div>
  );
}
