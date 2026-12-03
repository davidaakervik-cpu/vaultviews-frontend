import type { Metadata } from "next";
import Landing from "@/components/Landing";
import { dict } from "@/lib/i18n";

// Rebuild at most once an hour so the charts pick up new data.
export const revalidate = 3600;

export const metadata: Metadata = {
  title: dict.no.meta.title,
  description: dict.no.meta.description,
  alternates: { canonical: "/no", languages: { en: "/", nb: "/no" } },
};

export default function HomeNo() {
  return <Landing lang="no" />;
}
