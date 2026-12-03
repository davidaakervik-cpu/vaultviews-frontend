import styles from "./Landing.module.css";
import DotFlow from "./dots/DotFlow";
import Logo from "./Logo";
import Reveal from "./Reveal";
import Stats from "./Stats";
import Story from "./Story";
import MacroChart, { type ChartSeries } from "./MacroChart";
import { dict, homePath, loginPath, type Lang } from "@/lib/i18n";
import { getStats } from "@/lib/stats";
import { SERIES, getMacroRows, labelFor, seriesPoints, spreadPoints } from "@/lib/macro";

const BRASS = "#c9a24b";
const STEEL = "#7f9cc9";

export default async function Landing({ lang }: { lang: Lang }) {
  const t = dict[lang];
  const login = loginPath(lang);
  const [{ rows, reason }, stats] = await Promise.all([getMacroRows(), getStats()]);

  let charts: React.ReactNode = <p className={styles.unavailable} data-reason={reason}>{t.insights.unavailable}</p>;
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
            <Logo height={60} />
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
          <div className={styles.heroDots} aria-hidden="true">
            <DotFlow />
          </div>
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

        </section>

        <section className={styles.intro}>
          <Reveal text={t.intro.text} />
        </section>

        {stats && (
          <Stats
            title={t.stats.title}
            locale={t.locale}
            items={[
              { label: t.stats.items.institutions, value: stats.institutions },
              { label: t.stats.items.datapoints, value: stats.datapoints },
              { label: t.stats.items.metrics, value: stats.metrics },
              { label: t.stats.items.macro, value: stats.macro_series },
            ]}
            coverage={t.stats.coverage.replace("{from}", String(stats.first_year)).replace("{to}", String(stats.last_year))}
            scope={t.data.scope}
          />
        )}

        <Story title={t.story.title} steps={t.story.steps} sources={t.story.sources} />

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
          <p className={styles.source}>{t.data.scope}</p>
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
