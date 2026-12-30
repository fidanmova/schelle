import { hasLocale } from "@/i18n/config";
import { getProducts } from "@/lib/content";

/**
 * Creates a Stripe Checkout session for the cart and returns its URL.
 * Stripe's hosted page collects payment and the shipping address, so no
 * customer accounts are needed. Prices are always taken from the server.
 *
 * Needs STRIPE_SECRET_KEY; without it this answers 503 "not_configured" and
 * the cart offers ordering by email instead.
 */

type Item = { slug: string; size: string; qty: number };

export async function POST(request: Request) {
  const body = (await request.json().catch(() => null)) as { lang?: string; items?: Item[] } | null;
  const lang = body?.lang && hasLocale(body.lang) ? body.lang : "de";
  const items = Array.isArray(body?.items) ? body.items.slice(0, 50) : [];

  const products = await getProducts(lang);
  const lines = items.flatMap((item) => {
    const product = products.find((p) => p.slug === item?.slug);
    const qty = Math.floor(Number(item?.qty));
    if (!product || product.soldOut || !(qty >= 1 && qty <= 20)) return [];
    const sizeOk = product.sizes.length ? product.sizes.includes(item.size) : item.size === "–";
    return sizeOk ? [{ product, size: item.size, qty }] : [];
  });
  if (lines.length === 0) return Response.json({ error: "empty" }, { status: 400 });

  const key = process.env.STRIPE_SECRET_KEY;
  if (!key) return Response.json({ error: "not_configured" }, { status: 503 });

  const origin = process.env.NEXT_PUBLIC_SITE_URL || new URL(request.url).origin;
  const countries = (process.env.SHIPPING_COUNTRIES || "DE,AT").split(",").map((c) => c.trim());
  const shippingCents = Number(process.env.SHIPPING_CENTS || 490);

  const form = new URLSearchParams({
    mode: "payment",
    locale: lang,
    success_url: `${origin}/${lang}/shop/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${origin}/${lang}/cart`,
    "shipping_options[0][shipping_rate_data][type]": "fixed_amount",
    "shipping_options[0][shipping_rate_data][display_name]": lang === "de" ? "Versand" : "Shipping",
    "shipping_options[0][shipping_rate_data][fixed_amount][amount]": String(shippingCents),
    "shipping_options[0][shipping_rate_data][fixed_amount][currency]": "eur",
  });
  countries.forEach((c, i) => form.append(`shipping_address_collection[allowed_countries][${i}]`, c));
  lines.forEach(({ product, size, qty }, i) => {
    const p = `line_items[${i}]`;
    form.append(`${p}[quantity]`, String(qty));
    form.append(`${p}[price_data][currency]`, "eur");
    form.append(`${p}[price_data][unit_amount]`, String(Math.round(product.price * 100)));
    form.append(`${p}[price_data][product_data][name]`, size !== "–" ? `${product.title} (${size})` : product.title);
    const img = product.images[0]?.src;
    const abs = img?.startsWith("http") ? img : `${origin}${img}`;
    if (img && abs.startsWith("https://")) form.append(`${p}[price_data][product_data][images][0]`, abs);
  });

  const res = await fetch("https://api.stripe.com/v1/checkout/sessions", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/x-www-form-urlencoded" },
    body: form,
  });
  const session = await res.json();
  if (!res.ok || !session.url) {
    console.error("[checkout] Stripe error:", session?.error?.message ?? res.status);
    return Response.json({ error: "stripe" }, { status: 502 });
  }
  return Response.json({ url: session.url });
}
