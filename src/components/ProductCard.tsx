import Image from "next/image";
import Link from "next/link";

import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { formatPrice } from "@/lib/format";
import type { Product } from "@/lib/types";

export function ProductCard({
  product,
  lang,
  t,
  index,
}: {
  product: Product;
  lang: Locale;
  t: Dictionary;
  index: number;
}) {
  const img = product.images[0];
  return (
    <Link href={`/${lang}/shop/${product.slug}`} className="group block">
      <div
        className={`relative aspect-square overflow-hidden rounded-2xl border-2 border-ink bg-surface transition-transform duration-300 group-hover:-translate-y-1 ${
          index % 2 ? "group-hover:rotate-1" : "group-hover:-rotate-1"
        } shadow-[5px_5px_0_var(--ink)] group-hover:shadow-[8px_8px_0_var(--blue)]`}
      >
        {img && (
          <Image
            src={img.src}
            alt={img.alt}
            fill
            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
            placeholder={img.blur ? "blur" : "empty"}
            blurDataURL={img.blur}
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        )}
        {product.soldOut && (
          <span className="absolute top-3 left-3 -rotate-6 rounded-full bg-red px-3 py-1 font-display text-white">
            {t.shop.soldOut}
          </span>
        )}
      </div>
      <h2 className="mt-4 font-display text-xl leading-tight">{product.title}</h2>
      <p className="text-ink/70">{formatPrice(product.price, lang)}</p>
    </Link>
  );
}
