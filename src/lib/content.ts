import "server-only";

import type { Locale } from "@/i18n/config";
import { demoProducts, demoSettings, demoWorks } from "@/lib/demo";
import { backgrounds, type Localized, type Pic, type Product, type Settings, type Work, type WorkKind } from "@/lib/types";
import { sanityFetch } from "@/sanity/lib/client";
import { productsQuery, settingsQuery, worksQuery } from "@/sanity/lib/queries";

/** Pick a language, falling back to the other one. */
export const pick = (value: Localized | string, lang: Locale): string => {
  if (!value) return "";
  if (typeof value === "string") return value;
  return value[lang] || value.de || value.en || "";
};

type SanityImage = {
  alt?: string | null;
  asset?: {
    url: string;
    metadata?: { lqip?: string; dimensions?: { width: number; height: number } };
  } | null;
} | null;

function toPic(image: SanityImage, alt: string): Pic | null {
  if (!image?.asset?.url) return null;
  const d = image.asset.metadata?.dimensions;
  return {
    src: image.asset.url,
    width: d?.width ?? 1200,
    height: d?.height ?? 1500,
    alt: image.alt || alt,
    blur: image.asset.metadata?.lqip,
  };
}

type RawSettings = Partial<Record<keyof Settings, Localized | string | SanityImage>>;

export async function getSettings(lang: Locale): Promise<Settings> {
  const raw = await sanityFetch<RawSettings | null>(settingsQuery, {}, null);
  const get = (key: keyof Settings) => {
    const value = raw?.[key] as Localized | string;
    const text = pick(value, lang);
    return text || pick(demoSettings[key] as Localized | string, lang);
  };
  const background = backgrounds.find((b) => b === raw?.background) ?? "sand";
  return {
    background,
    intro: get("intro"),
    instagram: get("instagram").replace(/^@/, ""),
    email: get("email"),
    aboutText: get("aboutText"),
    portrait: toPic((raw?.portrait as SanityImage) ?? null, "self-portrait"),
    imprint: get("imprint"),
    privacy: get("privacy"),
    terms: get("terms"),
  };
}

type RawWork = {
  _id: string;
  slug: string;
  title: Localized;
  caption: Localized;
  kind: WorkKind | null;
  year: number | null;
  image: SanityImage;
};

export async function getWorks(lang: Locale): Promise<Work[]> {
  const raw = await sanityFetch<RawWork[] | null>(worksQuery, {}, null);
  if (raw?.length) {
    return raw.flatMap((r) => {
      const title = pick(r.title, lang);
      const image = toPic(r.image, title);
      return image
        ? [{ id: r._id, slug: r.slug, title, caption: pick(r.caption, lang), kind: r.kind, year: r.year, image }]
        : [];
    });
  }
  return demoWorks.map((d) => ({
    id: `demo-${d.slug}`,
    slug: d.slug,
    title: pick(d.title, lang),
    caption: pick(d.caption, lang),
    kind: d.kind,
    year: d.year,
    image: d.image,
  }));
}

type RawProduct = {
  _id: string;
  slug: string;
  title: Localized;
  description: Localized;
  price: number;
  sizes: string[] | null;
  images: SanityImage[] | null;
  soldOut: boolean | null;
};

export async function getProducts(lang: Locale): Promise<Product[]> {
  const raw = await sanityFetch<RawProduct[] | null>(productsQuery, {}, null);
  if (raw?.length) {
    return raw.map((r) => {
      const title = pick(r.title, lang);
      return {
        id: r._id,
        slug: r.slug,
        title,
        description: pick(r.description, lang),
        price: r.price,
        sizes: r.sizes ?? [],
        images: (r.images ?? []).map((i) => toPic(i, title)).filter((p): p is Pic => !!p),
        soldOut: !!r.soldOut,
      };
    });
  }
  return demoProducts.map((d) => ({
    id: `demo-${d.slug}`,
    slug: d.slug,
    title: pick(d.title, lang),
    description: pick(d.description, lang),
    price: d.price,
    sizes: d.sizes,
    images: d.images,
    soldOut: d.soldOut,
  }));
}

export async function getProduct(lang: Locale, slug: string) {
  return (await getProducts(lang)).find((p) => p.slug === slug) ?? null;
}

/** Splits text on blank lines into paragraphs. */
export const paragraphs = (text: string) =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean);
