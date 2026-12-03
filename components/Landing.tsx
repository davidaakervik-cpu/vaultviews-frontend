import styles from "./Landing.module.css";
import MacroChart, { type ChartSeries } from "./MacroChart";
import { dict, homePath, loginPath, type Lang } from "@/lib/i18n";
import { SERIES, getMacroRows, labelFor, seriesPoints, spreadPoints } from "@/lib/macro";

const BRASS = "#c9a24b";
const STEEL = "#7f9cc9";

export default async function Landing({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const login = loginPath(lang);
  const { rows, reason, detail } = await getMacroRows();

  let charts: React.ReactNode = <p className={styles.unavailable} data-reason={reason} data-detail={detail}>{t.insights.unavailable}</p>;
  let sourceNote: string | null = null;

  if (rows) {
    const labels = {
      period: t.insights.period,
      series: t.insights.series,
      latest: t.insights.latest,
      ranges: t.insights.ranges,
    };
    const aria = (title: string) => t.insights.chartAria.replace("{title}", title);

    const policyChart: ChartSeries[] = [
      { id: SERIES.policy, label: labelFor(rows, SERIES.policy, lang), color: BRASS, points: seriesPoints(rows, SERIES.policy) },
      { id: SERIES.nibor, label: labelFor(rows, SERIES.nibor, lang), color: STEEL, points: seriesPoints(rows, SERIES.nibor) },
    ];
    const loansChart: ChartSeries[] = [
      { id: SERIES.home, label: labelFor(rows, SERIES.home, lang), color: BRASS, points: seriesPoints(rows, SERIES.home) },
      { id: SERIES.other, label: labelFor(rows, SERIES.other, lang), color: STEEL, points: seriesPoints(rows, SERIES.other) },
    ];
    const spreadChart: ChartSeries[] = [
      { id: "spread-home", label: t.insights.spread.home, color: BRASS, points: spreadPoints(rows, SERIES.home, SERIES.policy) },
      { id: "spread-other", label: t.insights.spread.other, color: STEEL, points: spreadPoints(rows, SERIES.other, SERIES.policy) },
    ];

    charts = (
      <div className={styles.charts}>
        <MacroChart
          title={t.insights.policy.title}
          description={t.insights.policy.description}
          series={policyChart}
          unit="%"
          locale={t.locale}
          labels={{ ...labels, chartAria: aria(t.insights.policy.title) }}
        />
        <MacroChart
          title={t.insights.loans.title}
          description={t.insights.loans.description}
          series={loansChart}
          unit="%"
          locale={t.locale}
          labels={{ ...labels, chartAria: aria(t.insights.loans.title) }}
        />
        <MacroChart
          wide
          title={t.insights.spread.title}
          description={t.insights.spread.description}
          series={spreadChart}
          unit={t.insights.spread.unit}
          locale={t.locale}
          labels={{ ...labels, chartAria: aria(t.insights.spread.title) }}
        />
      </div>
    );

    const latest = rows.reduce((max, r) => (r.period_end > max ? r.period_end : max), rows[0].period_end);
    const latestText = new Intl.DateTimeFormat(t.locale, { month: "long", year: "numeric", timeZone: "UTC" }).format(
      Date.parse(`${latest}T00:00:00Z`),
    );
    sourceNote = t.insights.source.replace("{date}", latestText);
  }

  return (
    <div className={styles.page} lang={t.htmlLang}>
      <div className={styles.headerBar}>
        <header className={styles.header}>
          <a href="#top" className={styles.brand} aria-label={t.nav.home}>
            <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
              <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
              <circle cx="16" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.55" />
              <path d="M16 16 L16 4" stroke="var(--brass)" strokeWidth="2.5" strokeLinecap="round" />
              <circle cx="16" cy="16" r="2.2" fill="var(--brass)" />
            </svg>
            <span>VaultViews</span>
          </a>

          <nav className={styles.nav} aria-label={t.nav.primary}>
            <a href="#insights" className={styles.navLink}>{t.nav.insights}</a>
            <a href="#platform" className={styles.navLink}>{t.nav.platform}</a>
            <a href="#data" className={styles.navLink}>{t.nav.data}</a>

            <div className={styles.lang} role="group" aria-label={t.nav.language}>
              <a href={homePath("en")} hrefLang="en" lang="en" aria-current={lang === "en" ? "true" : undefined}>EN</a>
              <a href={homePath("no")} hrefLang="nb" lang="nb" aria-current={lang === "no" ? "true" : undefined}>NO</a>
            </div>

            <a href={login} className={styles.navCta}>{t.nav.signIn}</a>
          </nav>
        </header>
      </div>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>{t.hero.eyebrow}</p>
            <h1>{t.hero.title}</h1>
            <p className={styles.lead}>{t.hero.lead}</p>
            <div className={styles.actions}>
              <a href={login} className={styles.primary}>{t.hero.ctaPrimary}</a>
              <a href="#insights" className={styles.secondary}>{t.hero.ctaSecondary}</a>
            </div>
            <p className={styles.note}>{t.hero.note}</p>
          </div>

          <div className={styles.heroArt} aria-hidden="true">
            <svg viewBox="0 0 420 360">
              <defs>
                <linearGradient id="vv-fade" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0" stopColor="var(--brass)" stopOpacity="0.35" />
                  <stop offset="1" stopColor="var(--brass)" stopOpacity="0" />
                </linearGradient>
              </defs>
              <rect x="1" y="1" width="418" height="358" rx="18" fill="var(--panel)" stroke="var(--line)" />
              <g stroke="var(--line)" strokeWidth="1">
                <line x1="30" y1="80" x2="390" y2="80" />
                <line x1="30" y1="140" x2="390" y2="140" />
                <line x1="30" y1="200" x2="390" y2="200" />
                <line x1="30" y1="260" x2="390" y2="260" />
              </g>
              <path d="M30 250 L90 228 L150 236 L210 180 L270 168 L330 120 L390 96 L390 290 L30 290 Z" fill="url(#vv-fade)" />
              <path
                d="M30 250 L90 228 L150 236 L210 180 L270 168 L330 120 L390 96"
                fill="none"
                stroke="var(--brass)"
                strokeWidth="3"
                strokeLinejoin="round"
                strokeLinecap="round"
              />
              <path
                d="M30 270 L90 262 L150 254 L210 246 L270 226 L330 214 L390 196"
                fill="none"
                stroke="var(--steel)"
                strokeWidth="2.5"
                strokeDasharray="2 7"
                strokeLinecap="round"
              />
              <circle cx="390" cy="96" r="5" fill="var(--brass)" />
            </svg>
          </div>
        </section>

        <section id="insights" className={styles.section}>
          <h2>{t.insights.title}</h2>
          <p className={styles.sectionLead}>{t.insights.lead}</p>
          {charts}
          {sourceNote && <p className={styles.source}>{sourceNote}</p>}
        </section>

        <section id="platform" className={styles.sectionAlt}>
          <div className={styles.sectionInner}>
            <h2>{t.platform.title}</h2>
            <div className={styles.cards}>
              {t.platform.features.map((f) => (
                <article key={f.title} className={styles.card}>
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section id="data" className={styles.section}>
          <h2>{t.data.title}</h2>
          <p className={styles.sectionLead}>{t.data.lead}</p>
          <ul className={styles.coverage}>
            {t.data.coverage.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </section>

        <section className={styles.cta}>
          <h2>{t.cta.title}</h2>
          <p>{t.cta.text}</p>
          <a href={login} className={styles.primary}>{t.cta.button}</a>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>{t.footer.owner}</span>
        <span>VaultViews</span>
      </footer>
    </div>
  );
}
