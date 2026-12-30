import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { Hero } from "@/components/Hero";
import { WorkGrid } from "@/components/WorkGrid";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSettings, getWorks } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: { absolute: "schelle040" } } : {};
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const [settings, works] = await Promise.all([getSettings(lang), getWorks(lang)]);

  return (
    <div className="mx-auto max-w-[1500px] px-4 md:px-8">
      <Hero lines={t.home.hero} intro={settings.intro} images={works.slice(0, 6).map((w) => w.image)} scrollLabel={t.home.scroll} />
      <WorkGrid works={works} t={t} />
    </div>
  );
}
