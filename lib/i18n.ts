export type Lang = "en" | "no";

const en = {
  htmlLang: "en",
  locale: "en-GB",
  meta: {
    title: "VaultViews | Financial intelligence for financial institutions",
    description:
      "Structured data on financial institutions, with an analytical engine on top. Interactive views of Norwegian interest rates.",
  },
  nav: {
    insights: "Insights",
    platform: "Platform",
    data: "Data",
    signIn: "Sign in",
    language: "Language",
    home: "VaultViews home",
    primary: "Primary",
  },
  hero: {
    eyebrow: "Financial intelligence for financial institutions",
    title: "Financial data you can trace, compare and trust.",
    lead: "VaultViews brings reporting from financial institutions into one structured database and puts an analytical engine on top of it. Built for analysts, treasurers and credit professionals who need the numbers and the source behind them.",
    ctaPrimary: "Sign in",
    ctaSecondary: "See the data",
    note: "Access is by invitation. Sign in with a one-time link sent to your email.",
  },
  intro: {
    text: "Every institution publishes its numbers in its own way. VaultViews gathers them, gives them one structure and keeps the link back to the source, so you can spend your time on the analysis instead of the clean-up.",
  },
  story: {
    title: "From scattered reports to one clear picture",
    sources: ["Annual reports", "Pillar 3", "Registers", "Regulatory data", "Market data"],
    steps: [
      { n: "01", title: "Collect", text: "Annual reports, Pillar 3 disclosures, registers and regulatory data are gathered from the original sources, institution by institution and year by year." },
      { n: "02", title: "Structure", text: "Every figure is mapped to a common definition and stored with its source, so institutions and periods can be compared without guesswork." },
      { n: "03", title: "Analyze", text: "The analytical engine turns the structured data into trends, peer comparisons and answers you can trace back to the page they came from." },
    ],
  },
  stats: {
    title: "The database in numbers",
    items: { institutions: "Institutions", datapoints: "Data points", metrics: "Metrics", macro: "Macro series" },
    coverage: "Coverage {from} to {to}",
  },
  insights: {
    title: "Norwegian interest rates at a glance",
    lead: "Selected series from the VaultViews macro database. Hover over a chart for exact values, and change the period or series with the buttons.",
    unavailable: "The charts are temporarily unavailable.",
    source: "Source: Statistics Norway (SSB), tables 10701 and 10729. Latest observation: {date}.",
    chartAria: "Line chart: {title}",
    period: "Period",
    series: "Series",
    latest: "Latest",
    ranges: { "5y": "5 years", "10y": "10 years", all: "All" },
    policy: {
      title: "Policy rate and NIBOR",
      description: "Norges Bank's policy rate and the effective 3-month NIBOR, monthly.",
    },
    loans: {
      title: "Interest rates on new loans",
      description: "Average rate on new loans by type, all sectors, monthly.",
    },
    spread: {
      title: "Spread to the policy rate",
      description: "Rates on new loans minus the policy rate, in percentage points.",
      home: "Home-secured loans",
      other: "Other amortising loans",
      unit: "pp",
    },
  },
  platform: {
    title: "One place for the numbers behind financial institutions",
    features: [
      {
        title: "One structured source",
        text: "Reporting is collected into a single database where every figure is keyed to institution, period, scope and accounting standard, so numbers line up instead of living in separate spreadsheets.",
      },
      {
        title: "Traceable to the source",
        text: "Each data point carries its source and the batch it was loaded in. You can see where a number came from before you rely on it.",
      },
      {
        title: "Built for comparison",
        text: "Consistent metric definitions across parent and group reporting make it straightforward to compare institutions, peer groups and periods side by side.",
      },
    ],
  },
  data: {
    title: "What goes into the database",
    lead: "Data is loaded in tracked batches from published reports and public registers, and checked before it reaches the analytical engine.",
    coverage: [
      "Annual and interim reports",
      "Pillar 3 disclosures",
      "Regulatory and register data",
      "Covered bond cover pools",
    ],
  },
  cta: {
    title: "Ready to take a look?",
    text: "VaultViews is open to invited users. Enter your email and we send you a one-time sign-in link.",
    button: "Sign in",
  },
  mfa: {
    enrollTitle: "Set up two-step verification",
    enrollLead: "Scan the QR code with an authenticator app such as Microsoft Authenticator, Google Authenticator or 1Password. Then enter the 6-digit code the app shows.",
    scanAlt: "QR code for your authenticator app",
    manual: "Cannot scan? Enter this key in the app instead",
    challengeTitle: "Enter your code",
    challengeLead: "Open your authenticator app and enter the current 6-digit code.",
    codeLabel: "6-digit code",
    verify: "Verify",
    verifying: "Verifying…",
    loading: "Loading…",
    invalid: "That code did not work. Check the code and try again.",
    failed: "Something went wrong. Reload the page and try again.",
    signOut: "Sign out",
  },
  footer: { owner: "© 2026 AKERVIG AS" },
  login: {
    title: "Sign in",
    lead: "Enter your email and we will send you a one-time sign-in code.",
    emailLabel: "Email",
    placeholder: "you@company.com",
    submit: "Send sign-in code",
    codeLabel: "Code from the email",
    codePlaceholder: "123456",
    codeSubmit: "Sign in",
    verifying: "Checking…",
    wrongCode: "That code did not work or has expired. Check it and try again, or request a new one.",
    useOther: "Use another email",
    sending: "Sending…",
    foot: "Access is by invitation.",
    back: "Back to site",
    invalidLink: "That link is invalid or has expired. Request a new one below.",
    invalidEmail: "Enter a valid email address.",
    tooMany: "Too many attempts. Wait a minute and try again.",
    sent: "If this address has access, a code is on its way. Enter it below.",
  },
};

export type Dict = typeof en;

const no: Dict = {
  htmlLang: "nb",
  locale: "nb-NO",
  meta: {
    title: "VaultViews | Finansiell innsikt for finansinstitusjoner",
    description:
      "Strukturerte data om finansinstitusjoner, med en analysemotor på toppen. Interaktive visninger av norske renter.",
  },
  nav: {
    insights: "Innsikt",
    platform: "Plattform",
    data: "Data",
    signIn: "Logg inn",
    language: "Språk",
    home: "VaultViews forside",
    primary: "Hovedmeny",
  },
  hero: {
    eyebrow: "Finansiell innsikt for finansinstitusjoner",
    title: "Finansdata du kan spore, sammenligne og stole på.",
    lead: "VaultViews samler rapporteringen fra finansinstitusjoner i én strukturert database og legger en analysemotor oppå. Laget for analytikere, treasurere og kredittfolk som trenger tallene og kilden bak dem.",
    ctaPrimary: "Logg inn",
    ctaSecondary: "Se dataene",
    note: "Tilgang er etter invitasjon. Logg inn med en engangslenke som sendes til e-posten din.",
  },
  intro: {
    text: "Hver institusjon publiserer tallene sine på sin egen måte. VaultViews samler dem, gir dem én struktur og beholder koblingen tilbake til kilden, slik at du kan bruke tiden på analysen i stedet for opprydding.",
  },
  story: {
    title: "Fra spredte rapporter til ett tydelig bilde",
    sources: ["Årsrapporter", "Pilar 3", "Registre", "Tilsynsdata", "Markedsdata"],
    steps: [
      { n: "01", title: "Samle", text: "Årsrapporter, Pilar 3-rapportering, registre og tilsynsdata hentes fra originalkildene, institusjon for institusjon og år for år." },
      { n: "02", title: "Strukturer", text: "Hvert tall knyttes til en felles definisjon og lagres med kilden, slik at institusjoner og perioder kan sammenlignes uten gjetting." },
      { n: "03", title: "Analyser", text: "Analysemotoren gjør de strukturerte dataene om til trender, sammenligninger mellom institusjoner og svar du kan spore tilbake til siden de kom fra." },
    ],
  },
  stats: {
    title: "Databasen i tall",
    items: { institutions: "Institusjoner", datapoints: "Datapunkter", metrics: "Måltall", macro: "Makroserier" },
    coverage: "Dekning {from} til {to}",
  },
  insights: {
    title: "Norske renter i korte trekk",
    lead: "Utvalgte serier fra VaultViews' makrodatabase. Hold musepekeren over en graf for eksakte verdier, og bytt periode eller serie med knappene.",
    unavailable: "Grafene er midlertidig utilgjengelige.",
    source: "Kilde: Statistisk sentralbyrå (SSB), tabell 10701 og 10729. Siste observasjon: {date}.",
    chartAria: "Linjegraf: {title}",
    period: "Periode",
    series: "Serier",
    latest: "Siste",
    ranges: { "5y": "5 år", "10y": "10 år", all: "Alle" },
    policy: {
      title: "Styringsrente og NIBOR",
      description: "Norges Banks styringsrente og effektiv 3-måneders NIBOR, månedlig.",
    },
    loans: {
      title: "Renter på nye utlån",
      description: "Gjennomsnittlig rente på nye utlån etter type, alle sektorer, månedlig.",
    },
    spread: {
      title: "Avstand til styringsrenten",
      description: "Rente på nye utlån minus styringsrenten, i prosentpoeng.",
      home: "Utlån med pant i bolig",
      other: "Andre nedbetalingslån",
      unit: "pp",
    },
  },
  platform: {
    title: "Ett sted for tallene bak finansinstitusjonene",
    features: [
      {
        title: "Én strukturert kilde",
        text: "Rapporteringen samles i én database der hvert tall er knyttet til institusjon, periode, konsernnivå og regnskapsstandard, slik at tallene passer sammen i stedet for å ligge i separate regneark.",
      },
      {
        title: "Sporbar til kilden",
        text: "Hvert datapunkt har med kilden og lastebatchen det kom fra. Du ser hvor et tall kommer fra før du bruker det.",
      },
      {
        title: "Bygget for sammenligning",
        text: "Konsistente måltalldefinisjoner på tvers av mor- og konsernrapportering gjør det enkelt å sammenligne institusjoner, grupper og perioder side om side.",
      },
    ],
  },
  data: {
    title: "Hva som ligger i databasen",
    lead: "Data lastes inn i sporbare batcher fra publiserte rapporter og offentlige registre, og kontrolleres før de når analysemotoren.",
    coverage: [
      "Års- og delårsrapporter",
      "Pillar 3-rapportering",
      "Tilsyns- og registerdata",
      "Sikkerhetsmasser for obligasjoner med fortrinnsrett",
    ],
  },
  cta: {
    title: "Klar for å ta en titt?",
    text: "VaultViews er åpen for inviterte brukere. Skriv inn e-postadressen din, så sender vi deg en engangslenke for innlogging.",
    button: "Logg inn",
  },
  mfa: {
    enrollTitle: "Sett opp tofaktor",
    enrollLead: "Skann QR-koden med en autentiseringsapp som Microsoft Authenticator, Google Authenticator eller 1Password. Skriv deretter inn den 6-sifrede koden appen viser.",
    scanAlt: "QR-kode for autentiseringsappen din",
    manual: "Kan du ikke skanne? Skriv inn denne nøkkelen i appen i stedet",
    challengeTitle: "Skriv inn koden din",
    challengeLead: "Åpne autentiseringsappen og skriv inn den gjeldende 6-sifrede koden.",
    codeLabel: "6-sifret kode",
    verify: "Bekreft",
    verifying: "Bekrefter…",
    loading: "Laster…",
    invalid: "Koden fungerte ikke. Sjekk koden og prøv igjen.",
    failed: "Noe gikk galt. Last siden på nytt og prøv igjen.",
    signOut: "Logg ut",
  },
  footer: { owner: "© 2026 AKERVIG AS" },
  login: {
    title: "Logg inn",
    lead: "Skriv inn e-postadressen din, så sender vi deg en engangskode for innlogging.",
    emailLabel: "E-post",
    placeholder: "deg@firma.no",
    submit: "Send innloggingskode",
    codeLabel: "Kode fra e-posten",
    codePlaceholder: "123456",
    codeSubmit: "Logg inn",
    verifying: "Sjekker…",
    wrongCode: "Koden fungerte ikke eller har utløpt. Sjekk den og prøv igjen, eller be om en ny.",
    useOther: "Bruk en annen e-post",
    sending: "Sender…",
    foot: "Tilgang er etter invitasjon.",
    back: "Tilbake til nettstedet",
    invalidLink: "Lenken er ugyldig eller utløpt. Be om en ny nedenfor.",
    invalidEmail: "Skriv inn en gyldig e-postadresse.",
    tooMany: "For mange forsøk. Vent et minutt og prøv igjen.",
    sent: "Hvis denne adressen har tilgang, er en kode på vei. Skriv den inn nedenfor.",
  },
};

export const dict: Record<Lang, Dict> = { en, no };

export function parseLang(value: string | undefined | null): Lang {
  return value === "no" ? "no" : "en";
}

export function homePath(lang: Lang) {
  return lang === "no" ? "/no" : "/";
}

export function loginPath(lang: Lang) {
  return lang === "no" ? "/login?lang=no" : "/login";
}
