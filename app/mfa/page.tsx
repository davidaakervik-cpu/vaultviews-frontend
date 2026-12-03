import { cookies } from "next/headers";
import DotFlow from "@/components/dots/DotFlow";
import Logo from "@/components/Logo";
import MfaForm from "./MfaForm";
import styles from "../login/login.module.css";
import { dict, parseLang } from "@/lib/i18n";

export const metadata = { title: "Two-step verification | VaultViews" };

export default async function MfaPage({ searchParams }: { searchParams: Promise<{ lang?: string }> }) {
  const { lang: langParam } = await searchParams;
  const jar = await cookies();
  const lang = parseLang(langParam ?? jar.get("vv_lang")?.value);
  const t = dict[lang].mfa;

  return (
    <main className={styles.wrap} lang={dict[lang].htmlLang}>
      <div className={styles.dots} aria-hidden="true">
        <DotFlow />
      </div>
      <div className={styles.card}>
        <div className={styles.brand}>
          <Logo height={72} />
        </div>
        <MfaForm t={t} />
        <form action="/auth/signout" method="post">
          <button type="submit" className={styles.back} style={{ background: "none", border: 0, padding: 0, cursor: "pointer", font: "inherit" }}>
            {t.signOut}
          </button>
        </form>
      </div>
    </main>
  );
}
