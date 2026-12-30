import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { Reveal, SplitText } from "@/components/Reveal";
import { SillyFace } from "@/components/SillyFace";
import { Wobble } from "@/components/Wobble";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSettings, paragraphs } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).about.title } : {};
}

/** The four colour dots from the palette sheet. */
const dots = ["bg-sand", "bg-rosa", "bg-blue", "bg-red"];

export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const settings = await getSettings(lang);

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8">
      <SplitText as="h1" text={t.about.title} className="mb-12 text-center font-display text-6xl md:text-7xl" />
      <div className="grid items-center gap-12 md:grid-cols-2">
        <Wobble>
          <div className="relative rounded-[2rem] border-2 border-ink bg-surface p-5 shadow-[8px_8px_0_var(--blue)]">
            {settings.portrait ? (
              <Image
                src={settings.portrait.src}
                alt={settings.portrait.alt}
                width={settings.portrait.width}
                height={settings.portrait.height}
                sizes="(min-width: 768px) 45vw, 90vw"
                preload
                className="h-auto w-full rounded-[1.4rem]"
              />
            ) : (
              <div className="grid aspect-[4/5] place-items-center rounded-[1.4rem] bg-bg p-8">
                <div className="w-full">
                  <SillyFace className="mx-auto w-3/4" />
                  <p className="mt-6 text-center font-display text-2xl">{t.about.portraitSoon}</p>
                </div>
              </div>
            )}
          </div>
        </Wobble>
        <div>
          <div className="mb-6 flex gap-2" aria-hidden>
            {dots.map((d, i) => (
              <span
                key={d}
                className={`h-8 w-8 rounded-full border-2 border-ink ${d} animate-bounce`}
                style={{ animationDelay: `${i * 0.15}s`, animationDuration: "1.6s" }}
              />
            ))}
          </div>
          <div className="space-y-4 text-lg leading-relaxed">
            {paragraphs(settings.aboutText).map((p, i) => (
              <Reveal key={i} delay={i * 0.1}>
                <p>{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal delay={0.3} className="mt-8 flex flex-wrap gap-4">
            <a href={`https://instagram.com/${settings.instagram}`} target="_blank" rel="noreferrer" className="btn">
              @{settings.instagram}
            </a>
            <a href={`mailto:${settings.email}`} className="btn !bg-blue !text-white">
              {settings.email}
            </a>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
