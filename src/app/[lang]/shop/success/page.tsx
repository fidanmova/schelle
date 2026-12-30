import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { ClearCart } from "@/components/ClearCart";
import { SleepyCat } from "@/components/SleepyCat";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export const metadata: Metadata = { robots: { index: false } };

export default async function SuccessPage({ params }: PageProps<"/[lang]/shop/success">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  return (
    <div className="mx-auto max-w-xl px-4 text-center">
      <ClearCart />
      <h1 className="font-display text-7xl">{t.success.title}</h1>
      <p className="mt-4 text-lg">{t.success.text}</p>
      <div className="mx-auto mt-8 w-56">
        <SleepyCat />
      </div>
      <Link href={`/${lang}`} className="btn mt-8">
        {t.success.back}
      </Link>
    </div>
  );
}
