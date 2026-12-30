import type { Locale } from "@/i18n/config";

export const formatPrice = (euro: number, lang: Locale) =>
  new Intl.NumberFormat(lang === "de" ? "de-DE" : "en-GB", {
    style: "currency",
    currency: "EUR",
  }).format(euro);
