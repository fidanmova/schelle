import type { Metadata } from "next";
import { Gluten, Space_Grotesk } from "next/font/google";
import { notFound } from "next/navigation";

import "../globals.css";
import { Footer } from "@/components/Footer";
import { Logo } from "@/components/Logo";
import { Nav } from "@/components/Nav";
import { SmoothScroll } from "@/components/SmoothScroll";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { getSettings } from "@/lib/content";
import { BG_KEY } from "@/lib/types";

const display = Gluten({ variable: "--font-display", subsets: ["latin"] });
const body = Space_Grotesk({ variable: "--font-body", subsets: ["latin"] });

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const settings = await getSettings(lang);
  return {
    title: { default: "schelle040", template: "%s · schelle040" },
    description: settings.intro,
    icons: { icon: "/brand/cat.svg" },
    alternates: { languages: { de: "/de", en: "/en" } },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();
  const t = getDictionary(lang);
  const settings = await getSettings(lang);

  return (
    <html
      lang={lang}
      data-bg={settings.background}
      className={`${display.variable} ${body.variable} antialiased`}
      suppressHydrationWarning
    >
      <head>
        {/* Apply the visitor's saved background (sand / rosa) before the first paint. */}
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var b=localStorage.getItem("${BG_KEY}");if(b==="sand"||b==="rosa"||b==="blush")document.documentElement.setAttribute("data-bg",b)}catch(e){}})()`,
          }}
        />
      </head>
      <body className="min-h-screen">
        <SmoothScroll>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-1/2 focus:z-[100] focus:-translate-x-1/2 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2"
          >
            {t.skip}
          </a>
          <div className="flex min-h-screen flex-col">
            <Logo lang={lang} />
            <Nav lang={lang} t={t} background={settings.background} />
            <main id="main" className="flex-1 pt-28 md:pt-36">
              {children}
            </main>
            <Footer lang={lang} t={t} settings={settings} />
          </div>
        </SmoothScroll>
      </body>
    </html>
  );
}
