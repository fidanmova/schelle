"use client";

import { AnimatePresence, motion } from "motion/react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { BgSwitch } from "@/components/BgSwitch";
import { CartIcon } from "@/components/Icons";
import { rememberLocale, switchLocalePath, type Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { cartCount, useCart } from "@/lib/cart";
import type { Background } from "@/lib/types";

const spring = { type: "spring" as const, stiffness: 420, damping: 32 };

/** DE / EN as a segmented control with a sliding thumb. */
function LangSwitch({ lang, pathname, id }: { lang: Locale; pathname: string; id: string }) {
  return (
    <div className="flex rounded-full border-2 border-ink bg-bg p-1 font-display text-base" aria-label="Language">
      {(["de", "en"] as const).map((l) => {
        const active = l === lang;
        return (
          <Link
            key={l}
            href={switchLocalePath(pathname, l)}
            onClick={() => rememberLocale(l)}
            hrefLang={l}
            lang={l}
            aria-current={active ? "true" : undefined}
            className="relative rounded-full px-2.5 leading-7"
          >
            {active && <motion.span layoutId={`${id}-lang`} className="absolute inset-0 rounded-full bg-ink" transition={spring} />}
            <span className={`relative transition-colors ${active ? "text-bg" : "hover:text-ink/60"}`}>
              {l.toUpperCase()}
            </span>
          </Link>
        );
      })}
    </div>
  );
}

export function Nav({ lang, t, background }: { lang: Locale; t: Dictionary; background: Background }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState<string | null>(null);
  const [lastPath, setLastPath] = useState(pathname);
  const count = cartCount(useCart());

  if (lastPath !== pathname) {
    setLastPath(pathname);
    setOpen(false);
  }

  const links = [
    { href: `/${lang}`, label: t.nav.work, exact: true },
    { href: `/${lang}/shop`, label: t.nav.shop },
    { href: `/${lang}/about`, label: t.nav.about },
  ];
  const isActive = (href: string, exact?: boolean) => (exact ? pathname === href : pathname.startsWith(href));

  const cartLink = (
    <Link
      href={`/${lang}/cart`}
      className="relative grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-bg transition-transform hover:-rotate-12 hover:scale-105"
      aria-label={`${t.nav.cart} (${count})`}
    >
      <CartIcon className="h-5 w-5" />
      <AnimatePresence>
        {count > 0 && (
          <motion.span
            key={count}
            className="absolute -top-1.5 -right-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-red px-1 text-xs font-bold text-white"
            initial={{ scale: 0.3 }}
            animate={{ scale: [1.6, 1] }}
            exit={{ scale: 0 }}
            transition={{ duration: 0.35 }}
          >
            {count}
          </motion.span>
        )}
      </AnimatePresence>
    </Link>
  );

  return (
    <>
      <div className="fixed top-3 right-3 z-50 flex items-center gap-2 md:top-5 md:right-6 md:gap-3">
        {/* floating link bar */}
        <nav
          aria-label="Main"
          className="hidden rounded-full border-2 border-ink bg-bg/75 p-1 shadow-[4px_4px_0_var(--ink)] backdrop-blur-md md:block"
          onMouseLeave={() => setHovered(null)}
        >
          <ul className="flex items-center font-display text-xl">
            {links.map((l) => {
              const active = isActive(l.href, l.exact);
              return (
                <li key={l.href} className="relative" onMouseEnter={() => setHovered(l.href)}>
                  {hovered === l.href && !active && (
                    <motion.span layoutId="nav-hover" className="absolute inset-0 rounded-full bg-accent" transition={spring} />
                  )}
                  {active && <motion.span layoutId="nav-active" className="absolute inset-0 rounded-full bg-ink" transition={spring} />}
                  <Link
                    href={l.href}
                    aria-current={active ? "page" : undefined}
                    className={`relative block rounded-full px-4 py-1.5 transition-colors duration-200 ${active ? "text-bg" : ""}`}
                  >
                    {l.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
        <div className="hidden md:block">
          <LangSwitch lang={lang} pathname={pathname} id="desk" />
        </div>
        <div className="hidden lg:block">
          <BgSwitch t={t} fallback={background} id="desk" />
        </div>
        {cartLink}
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Menu"
          className="relative z-50 grid h-10 w-10 place-items-center rounded-full border-2 border-ink bg-bg md:hidden"
        >
          <span className="relative block h-3 w-5">
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 rotate-45" : "top-0"}`} />
            <span className={`absolute left-0 h-0.5 w-5 bg-ink transition ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
          </span>
        </button>
      </div>

      {/* tablet: background switch under the bar */}
      <div className="fixed top-20 right-6 z-50 hidden md:block lg:hidden">
        <BgSwitch t={t} fallback={background} id="tab" />
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            className="fixed inset-0 z-40 flex flex-col justify-center gap-10 bg-accent px-8 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 32px) 32px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 32px) 32px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 32px) 32px)" }}
            transition={{ duration: 0.5, ease: [0.65, 0, 0.35, 1] }}
          >
            <ul className="space-y-2 font-display text-5xl whitespace-nowrap">
              {links.map((l, i) => {
                const active = isActive(l.href, l.exact);
                return (
                  <motion.li
                    key={l.href}
                    initial={{ opacity: 0, y: 40, rotate: -4 }}
                    animate={{ opacity: 1, y: 0, rotate: 0 }}
                    transition={{ delay: 0.15 + i * 0.07, type: "spring", stiffness: 260, damping: 16 }}
                  >
                    <Link
                      href={l.href}
                      onClick={() => setOpen(false)}
                      aria-current={active ? "page" : undefined}
                      className={`inline-block rounded-full px-4 py-1 ${active ? "bg-ink text-accent" : ""}`}
                    >
                      {l.label}
                    </Link>
                  </motion.li>
                );
              })}
            </ul>
            <div className="flex flex-wrap items-center gap-4">
              <LangSwitch lang={lang} pathname={pathname} id="mob" />
              <BgSwitch t={t} fallback={background} id="mob" />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
