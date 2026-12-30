"use client";

import Image from "next/image";
import { useState } from "react";

import type { Pic } from "@/lib/types";

export function ProductGallery({ images }: { images: Pic[] }) {
  const [current, setCurrent] = useState(0);
  const img = images[current];
  if (!img) return null;
  return (
    <div>
      <div className="relative aspect-square overflow-hidden rounded-2xl border-2 border-ink bg-surface shadow-[6px_6px_0_var(--ink)]">
        <Image
          key={img.src}
          src={img.src}
          alt={img.alt}
          fill
          preload
          sizes="(min-width: 768px) 50vw, 100vw"
          placeholder={img.blur ? "blur" : "empty"}
          blurDataURL={img.blur}
          className="object-cover"
        />
      </div>
      {images.length > 1 && (
        <div className="mt-4 flex gap-3">
          {images.map((p, i) => (
            <button
              key={p.src}
              type="button"
              onClick={() => setCurrent(i)}
              aria-label={p.alt}
              aria-pressed={i === current}
              className={`relative h-20 w-20 overflow-hidden rounded-xl border-2 ${
                i === current ? "border-blue" : "border-ink/30"
              }`}
            >
              <Image src={p.src} alt="" fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
