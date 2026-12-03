import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { dict } from "@/lib/i18n";

// Rebuild at most once an hour so the charts pick up new data.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: dict.en.meta.title,
  description: dict.en.meta.description,
  alternates: { canonical: "/", languages: { en: "/", nb: "/no" } },
};

export default function Home() {
  return <Landing lang="en" />;
}
