import Link from "next/link";

import { SleepyCat } from "@/components/SleepyCat";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import type { Settings } from "@/lib/types";

/** One simple line on every page: instagram · email · imprint · privacy. */
export function Footer({ lang, t, settings }: { lang: Locale; t: Dictionary; settings: Settings }) {
  const sep = <span aria-hidden className="text-accent">✶</span>;
  return (
    <footer className="mt-24">
      <div className="mx-auto w-40 md:w-52">
        <SleepyCat />
      </div>
      <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t-2 border-ink px-4 py-5 text-sm md:text-base">
        <a
          href={`https://instagram.com/${settings.instagram}`}
          target="_blank"
          rel="noreferrer"
          className="marker"
        >
          instagram @{settings.instagram}
        </a>
        {sep}
        <a href={`mailto:${settings.email}`} className="marker">
          {settings.email}
        </a>
        {sep}
        <Link href={`/${lang}/imprint`} className="marker">
          {t.footer.imprint}
        </Link>
        {sep}
        <Link href={`/${lang}/privacy`} className="marker">
          {t.footer.privacy}
        </Link>
      </div>
    </footer>
  );
}
