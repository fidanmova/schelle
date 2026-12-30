"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import { de } from "@/i18n/de";
import { en } from "@/i18n/en";

export default function NotFound() {
  const { lang } = useParams<{ lang?: string }>();
  const t = lang === "en" ? en : de;
  return (
    <div className="mx-auto max-w-xl px-4 py-10 text-center">
      <p className="font-display text-[8rem] leading-none text-accent [text-shadow:4px_4px_0_var(--ink)]">404</p>
      <h1 className="mt-2 font-display text-5xl">{t.notFound.title}</h1>
      <p className="mt-3 text-lg">{t.notFound.text}</p>
      <Link href={`/${lang === "en" ? "en" : "de"}`} className="btn mt-8">
        {t.notFound.back}
      </Link>
    </div>
  );
}
