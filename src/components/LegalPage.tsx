import { notFound } from "next/navigation";

import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSettings, paragraphs } from "@/lib/content";

export type LegalKind = "imprint" | "privacy" | "terms";

/** Plain text page for the imprint, privacy policy and terms (editable in Sanity). */
export async function LegalPage({ lang, kind }: { lang: string; kind: LegalKind }) {
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const settings = await getSettings(lang);
  return (
    <article className="mx-auto max-w-2xl px-4">
      <h1 className="mb-8 font-display text-5xl md:text-6xl">{t.legal[kind]}</h1>
      <div className="space-y-4 leading-relaxed whitespace-pre-line">
        {paragraphs(settings[kind]).map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </article>
  );
}

export const legalTitle = (lang: string, kind: LegalKind) =>
  hasLocale(lang) ? { title: getDictionary(lang).legal[kind] } : {};
