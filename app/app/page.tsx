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

  return (
    <div className={styles.shell}>
      <header className={styles.header}>
        <span className={styles.brand}>
          <Logo height={36} />
        </span>
        <div className={styles.user}>
          <span className={styles.email}>{user.email}</span>
          <form action="/auth/signout" method="post">
            <button type="submit" className={styles.signout}>
              Sign out
            </button>
          </form>
        </div>
      </header>

      <main className={styles.main}>
        <h1 className={styles.title}>Analytical engine</h1>
        <p className={styles.lead}>You are signed in. The analytical engine will be built here.</p>
      </main>
    </div>
  );
}
