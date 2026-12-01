import styles from "./page.module.css";

const LOGIN_URL = "https://app.vaultviews.com/login";

const features = [
  {
    title: "One structured source",
    text: "Bank reporting is collected into a single database where every figure is keyed to bank, period, scope and accounting standard, so numbers line up instead of living in separate spreadsheets.",
  },
  {
    title: "Traceable to the source",
    text: "Each data point carries its source and the batch it was loaded in. You can see where a number came from before you rely on it.",
  },
  {
    title: "Built for comparison",
    text: "Consistent metric definitions across parent and group reporting make it straightforward to compare banks, peer groups and periods side by side.",
  },
];

const coverage = [
  "Annual and interim reports",
  "Pillar 3 disclosures",
  "Regulatory and register data",
  "Covered bond cover pools",
];

export default function Home() {
  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <a href="#top" className={styles.brand} aria-label="VaultViews home">
          <svg width="26" height="26" viewBox="0 0 32 32" aria-hidden="true">
            <circle cx="16" cy="16" r="14" fill="none" stroke="currentColor" strokeWidth="2" />
            <circle cx="16" cy="16" r="8" fill="none" stroke="currentColor" strokeWidth="2" opacity="0.55" />
            <path d="M16 16 L16 4" stroke="var(--brass)" strokeWidth="2.5" strokeLinecap="round" />
            <circle cx="16" cy="16" r="2.2" fill="var(--brass)" />
          </svg>
          <span>VaultViews</span>
        </a>
        <nav className={styles.nav} aria-label="Primary">
          <a href="#platform">Platform</a>
          <a href="#data">Data</a>
          <a href="#access">Access</a>
          <a href={LOGIN_URL} className={styles.navCta}>
            Sign in
          </a>
        </nav>
      </header>

      <main id="top">
        <section className={styles.hero}>
          <div className={styles.heroText}>
            <p className={styles.eyebrow}>Financial intelligence for banks</p>
            <h1>Bank data you can trace, compare and trust.</h1>
            <p className={styles.lead}>
              VaultViews brings bank reporting into one structured database and puts an
              analytical engine on top of it. Built for analysts, treasurers and credit
              professionals who need the numbers and the source behind them.
            </p>
            <div className={styles.actions}>
              <a href={LOGIN_URL} className={styles.primary}>
                Sign in
              </a>
              <a href="#platform" className={styles.secondary}>
                See how it works
              </a>
            </div>
            <p className={styles.note}>Access is by invitation. Sign in with a one-time link sent to your email.</p>
          </div>

          <div className={styles.heroArt} aria-hidden="true">
            <svg viewBox="0 0 420 360" role="img">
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
              <text x="30" y="46" className={styles.artLabel}>Total assets</text>
              <text x="30" y="318" className={styles.artLabel}>Period</text>
              <path
                d="M30 250 L90 228 L150 236 L210 180 L270 168 L330 120 L390 96 L390 290 L30 290 Z"
                fill="url(#vv-fade)"
              />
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

        <section id="platform" className={styles.section}>
          <h2>One place for the numbers behind the banks</h2>
          <div className={styles.cards}>
            {features.map((f) => (
              <article key={f.title} className={styles.card}>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section id="data" className={styles.sectionAlt}>
          <div className={styles.sectionInner}>
            <h2>What goes into the database</h2>
            <p className={styles.sectionLead}>
              Data is loaded in tracked batches from published reports and public registers, and
              checked before it reaches the analytical engine.
            </p>
            <ul className={styles.coverage}>
              {coverage.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </div>
        </section>

        <section id="access" className={styles.cta}>
          <h2>Ready to take a look?</h2>
          <p>VaultViews is open to invited users. Enter your email and we send you a one-time sign-in link.</p>
          <a href={LOGIN_URL} className={styles.primary}>
            Sign in
          </a>
        </section>
      </main>

      <footer className={styles.footer}>
        <span>&copy; 2026 AKERVIG AS</span>
        <span>VaultViews</span>
      </footer>
    </div>
  );
}
