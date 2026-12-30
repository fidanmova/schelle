import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductCard } from "@/components/ProductCard";
import { SplitText } from "@/components/Reveal";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProducts } from "@/lib/content";

export async function generateMetadata({ params }: PageProps<"/[lang]/shop">): Promise<Metadata> {
  const { lang } = await params;
  return hasLocale(lang) ? { title: getDictionary(lang).shop.title } : {};
}

export default async function ShopPage({ params }: PageProps<"/[lang]/shop">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const products = await getProducts(lang);

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <SplitText as="h1" text={t.shop.title} className="text-center font-display text-6xl md:text-7xl" />
      <p className="mt-3 mb-12 text-center text-lg text-ink/70">{t.shop.intro}</p>
      <div className="flex flex-wrap justify-center gap-x-8 gap-y-12">
        {products.map((p, i) => (
          <div key={p.id} className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc(33.333%-1.4rem)]">
            <ProductCard product={p} lang={lang} t={t} index={i} />
          </div>
        ))}
      </div>
    </div>
  );
}
