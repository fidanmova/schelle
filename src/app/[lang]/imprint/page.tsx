import type { Metadata } from "next";

import { LegalPage, legalTitle } from "@/components/LegalPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/imprint">): Promise<Metadata> {
  return legalTitle((await params).lang, "imprint");
}

export default async function Page({ params }: PageProps<"/[lang]/imprint">) {
  return <LegalPage lang={(await params).lang} kind="imprint" />;
}
