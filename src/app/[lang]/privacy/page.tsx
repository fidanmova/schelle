import type { Metadata } from "next";

import { LegalPage, legalTitle } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/privacy">): Promise<Metadata> {
  return legalTitle((await params).lang, "privacy");
}

export default async function Page({ params }: PageProps<"/[lang]/privacy">) {
  return <LegalPage lang={(await params).lang} kind="privacy" />;
}
