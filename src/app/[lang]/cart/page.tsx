import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { CartView } from "@/components/CartView";
import { SplitText } from "@/components/Reveal";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProducts, getSettings } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/cart">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).cart.title, robots: { index: false } } : {};
}

export default async function CartPage({ params }: PageProps<"/[lang]/cart">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const [products, settings] = await Promise.all([getProducts(lang), getSettings(lang)]);

  return (
    <div className="mx-auto max-w-5xl px-4 md:px-8">
      <SplitText as="h1" text={t.cart.title} className="mb-10 text-center font-display text-6xl md:text-7xl" />
      <CartView
        lang={lang}
        t={t}
        email={settings.email}
        products={products.map((p) => ({
          slug: p.slug,
          title: p.title,
          price: p.price,
          image: p.images[0] ?? null,
          soldOut: p.soldOut,
        }))}
      />
    </div>
  );
}
