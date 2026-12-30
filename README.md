# schelle040

Website + shop for schelle040: comics, zines, drawings and hand-printed shirts.
Built with **Next.js 16**, **Sanity** (content), **Motion** + **Lenis** (animation, smooth scroll).
German and English, colours from `public/colors.pdf`: background sand `#E9DFDF`, rosa
`#FF99D8` or light pink `#F2D2DD` (visitors switch with the colour dots in the menu; the Studio setting is the default), blue `#1FA8FF` as second colour, red `#CC0000` only
for highlights.

## Run it

```bash
npm install
npm run dev      # http://localhost:3000  → redirects to /de or /en
```

| Route                 | What it is                                                    |
| --------------------- | ------------------------------------------------------------- |
| `/de`, `/en`          | overview of all work (filter + lightbox)                      |
| `/[lang]/shop`        | shirts; `/[lang]/shop/[slug]` product page with sizes         |
| `/[lang]/cart`        | cart → Stripe checkout (or order by email)                    |
| `/[lang]/about`       | self-portrait + text                                          |
| `/[lang]/imprint`, `/privacy`, `/terms` | legal texts                                 |
| `/studio`             | Sanity Studio: edit everything                                |

The language is picked from the browser (or the last choice) by `src/proxy.ts`.
All interface text is in `src/i18n/de.ts` and `src/i18n/en.ts`.

## Content (Sanity)

Until a Sanity project is connected the site shows demo content from `src/lib/demo.ts`
using the pictures in `public/`.

1. Create a project at https://www.sanity.io/manage and put its id in `.env.local`
   (`NEXT_PUBLIC_SANITY_PROJECT_ID`).
2. Add `http://localhost:3000` (and later the live domain) under **API → CORS origins**.
3. Open `/studio`:
   - **Einstellungen / Settings**: default background colour (sand / rosa / light pink), intro line, Instagram name, email, about text,
     self-portrait, imprint, privacy policy, terms. Every text has a DE and an EN field.
   - **Arbeiten / Work**: one entry per picture on the homepage.
   - **Shop**: products with price, sizes, images, description, "sold out".

## Shop & payment

Checkout uses **Stripe Checkout** (cards, PayPal, Klarna, Apple/Google Pay can be switched on
in the Stripe dashboard). Stripe's page also asks for the shipping address, so customers need
no account / login.

Set in `.env.local` (see `.env.example`):

- `STRIPE_SECRET_KEY`: from the Stripe dashboard (`sk_test_…` for testing)
- `SHIPPING_CENTS`, `SHIPPING_COUNTRIES`: shipping price and countries
- `NEXT_PUBLIC_SITE_URL`: the live address

Without a Stripe key, the cart's button offers sending the order by email instead.

Before selling for real (Germany): fill in the imprint, privacy policy and terms /
cancellation policy (AGB & Widerrufsbelehrung) in the Studio.

## Where things live

- `src/app/[lang]/`: pages; `src/app/api/checkout/route.ts`: creates the Stripe session
- `src/components/Hero.tsx`: big rising headline + picture box on the homepage
- `src/app/[lang]/template.tsx`: colour curtain on page changes
- `src/components/BgSwitch.tsx`: the background switch (choice saved in the browser)
- `src/components/Logo.tsx`: logo that hides on scroll down and pops back on scroll up
- `src/components/WorkGrid.tsx`, `Lightbox.tsx`: homepage overview
- `src/lib/cart.ts`: cart (saved in the browser)
- `src/app/globals.css`: palette (`--sand`, `--rosa`, `--blue`, `--red`) and roles (`--bg`, `--accent`, `--surface`)
