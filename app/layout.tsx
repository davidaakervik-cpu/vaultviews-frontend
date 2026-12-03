import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";

const display = Outfit({ subsets: ["latin"], weight: ["200", "300", "400", "600"], variable: "--font-display", display: "swap" });

export const metadata: Metadata = {
  metadataBase: new URL("https://vaultviews.com"),
  title: "VaultViews",
  // Keep the site out of search engines until the landing page is made public.
  robots: { index: false, follow: false },
  description: "Financial intelligence for financial institutions: structured data on financial institutions, with an analytical engine on top.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className={display.variable}>{children}</body>
    </html>
  );
}
