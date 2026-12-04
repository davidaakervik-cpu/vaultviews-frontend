import Link from "next/link";
import DotFlow from "@/components/dots/DotFlow";
import Logo from "@/components/Logo";
import LoginForm from "./LoginForm";
import styles from "./login.module.css";
import { dict, homePath, parseLang } from "@/lib/i18n";

export const metadata = { title: "Sign in | VaultViews" };

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string; lang?: string }>;
}) {
  const { error, lang: langParam } = await searchParams;
  const lang = parseLang(langParam);
  const t = dict[lang].login;

  return (
    <main className={styles.wrap} lang={dict[lang].htmlLang}>
      <div className={styles.dots} aria-hidden="true">
        <DotFlow />
      </div>
      <div className={styles.card}>
        <Link href={homePath(lang)} className={styles.brand} aria-label="VaultViews">
          <Logo height={72} />
        </Link>
        <h1 className={styles.title}>{t.title}</h1>
        <p className={styles.lead}>{t.lead}</p>

        {error === "link" && (
          <p className={styles.error} role="alert">
            {t.invalidLink}
          </p>
        )}

        <LoginForm lang={lang} t={t} />

        <p className={styles.foot}>{t.foot}</p>
        <Link href={homePath(lang)} className={styles.back}>
          ← {t.back}
        </Link>
      </div>
    </main>
  );
}
