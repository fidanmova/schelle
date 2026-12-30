import type { Locale } from "@/i18n/config";

export type Localized = Partial<Record<Locale, string | null>> | null | undefined;

export type Pic = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** Tiny blurred preview (Sanity images only). */
  blur?: string;
};

export type WorkKind = "comic" | "zine" | "drawing" | "painting" | "illustration" | "print";

export type Work = {
  id: string;
  slug: string;
  title: string;
  caption: string;
  kind: WorkKind | null;
  year: number | null;
  image: Pic;
};

export type Product = {
  id: string;
  slug: string;
  title: string;
  description: string;
  /** Euro */
  price: number;
  sizes: string[];
  images: Pic[];
  soldOut: boolean;
};

export type Background = "sand" | "rosa" | "blush";
export const backgrounds: Background[] = ["sand", "rosa", "blush"];

export type Settings = {
  background: Background;
  intro: string;
  instagram: string;
  email: string;
  aboutText: string;
  portrait: Pic | null;
  imprint: string;
  privacy: string;
  terms: string;
};

/** localStorage key for the visitor's background choice. */
export const BG_KEY = "schelle-bg";
