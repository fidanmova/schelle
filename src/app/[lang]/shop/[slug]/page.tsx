import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { AddToCart } from "@/components/AddToCart";
import { ProductGallery } from "@/components/ProductGallery";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getProduct, getProducts, paragraphs } from "@/lib/content";
import { formatPrice } from "@/lib/format";

export async function generateStaticParams() {
  const all = await Promise.all(locales.map(async (lang) => (await getProducts(lang)).map((p) => ({ lang, slug: p.slug }))));
  return all.flat();
}

export async function generateMetadata({ params }: PageProps<"/[lang]/shop/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) return {};
  const product = await getProduct(lang, slug);
  return product ? { title: product.title, description: product.description.slice(0, 150) } : {};
}

export default async function ProductPage({ params }: PageProps<"/[lang]/shop/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const product = await getProduct(lang, slug);
  if (!product) notFound();

  return (
    <div className="mx-auto max-w-6xl px-4 md:px-8">
      <Link href={`/${lang}/shop`} className="marker mb-8 inline-block">
        {t.shop.back}
      </Link>
      <div className="grid gap-10 md:grid-cols-2 md:gap-14">
        <ProductGallery images={product.images} />
        <div>
          <h1 className="font-display text-4xl leading-tight md:text-5xl">{product.title}</h1>
          <p className="mt-3 text-2xl">{formatPrice(product.price, lang)}</p>
          <p className="text-sm text-ink/60">
            {t.shop.inclVat} ·{" "}
            <Link href={`/${lang}/terms`} className="underline">
              {t.shop.shippingInfo}
            </Link>
          </p>
          <div className="mt-6 space-y-3 leading-relaxed">
            {paragraphs(product.description).map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <div className="mt-8">
            <AddToCart slug={product.slug} sizes={product.sizes} soldOut={product.soldOut} t={t} />
          </div>
        </div>
      </div>
    </div>
  );
}
