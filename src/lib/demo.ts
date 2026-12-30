/**
 * Demo content: shown until a Sanity project is connected (or while a type
 * has no documents yet). Uses the pictures in /public. Edit in /studio.
 */

import type { Localized, WorkKind } from "@/lib/types";

type DemoPic = { src: string; width: number; height: number; alt: string };

const pic = (file: string, width: number, height: number, alt: string): DemoPic => ({
  src: `/${file}`,
  width,
  height,
  alt,
});

export const demoSettings: Record<string, Localized | string | DemoPic | null> = {
  intro: {
    de: "comics, zines, zeichnungen & shirts — alles handgemacht",
    en: "comics, zines, drawings & shirts — all handmade",
  },
  instagram: "schelle040",
  email: "jelle.landt@gmx.de",
  aboutText: {
    de: "hi, ich bin jelle aka schelle040!\n\nich zeichne comics, mache zines, male und bedrucke shirts von hand. meistens geht es um gefühle, freundschaft und die komischen kleinen momente dazwischen.\n\n(dieser text ist ein platzhalter — schreib hier ein bisschen über dich.)",
    en: "hi, i'm jelle aka schelle040!\n\ni draw comics, make zines, paint and print shirts by hand. mostly about feelings, friendship and the weird little moments in between.\n\n(this text is a placeholder — write a little about yourself here.)",
  },
  portrait: null,
  imprint: {
    de: "Angaben gemäß § 5 DDG\n\n[Vor- und Nachname]\n[Straße und Hausnummer]\n[PLZ und Ort]\n\nKontakt\nE-Mail: jelle.landt@gmx.de\n\n(Platzhalter — bitte mit den echten Angaben ersetzen.)",
    en: "Information according to § 5 DDG (German law)\n\n[First and last name]\n[Street and number]\n[Postcode and city]\n\nContact\nEmail: jelle.landt@gmx.de\n\n(Placeholder — please replace with the real details.)",
  },
  privacy: {
    de: "Hier kommt die Datenschutzerklärung hin. (Platzhalter — z. B. mit einem Generator für Datenschutzerklärungen erstellen und hier einfügen.)",
    en: "The privacy policy goes here. (Placeholder — e.g. create one with a privacy policy generator and paste it here.)",
  },
  terms: {
    de: "Hier kommen AGB, Widerrufsbelehrung und Versandinfos hin. (Platzhalter — wird für den Shop gebraucht.)",
    en: "Terms, cancellation policy and shipping info go here. (Placeholder — needed for the shop.)",
  },
};

export type DemoWork = {
  slug: string;
  title: Localized;
  caption: Localized;
  kind: WorkKind;
  year: number;
  image: DemoPic;
};

const w = (
  slug: string,
  kind: WorkKind,
  year: number,
  image: DemoPic,
  title: [string, string],
  caption: [string, string],
): DemoWork => ({
  slug,
  kind,
  year,
  image,
  title: { de: title[0], en: title[1] },
  caption: { de: caption[0], en: caption[1] },
});

export const demoWorks: DemoWork[] = [
  w("intimacy", "illustration", 2026, pic("IMG_6152.jpeg", 2048, 1448, "Two blue watercolour figures wrestling, text: intimacy is an extreme sport"),
    ["intimacy is an extreme sport", "intimacy is an extreme sport"], ["aquarell auf papier", "watercolour on paper"]),
  w("hug", "painting", 2026, pic("IMG_6158.jpeg", 1448, 2048, "Painting of a person with blue hair holding a red-haired child on a pink background"),
    ["ohne titel (umarmung)", "untitled (hug)"], ["acryl auf papier", "acrylic on paper"]),
  w("comic-zine", "comic", 2025, pic("IMG_6159.jpeg", 1448, 2048, "Spreads of a black and white comic zine"),
    ["comic zine", "comic zine"], ["seiten aus dem zine", "pages from the zine"]),
  w("disturb", "drawing", 2025, pic("IMG_6153.jpeg", 2048, 1448, "Ink portrait surrounded by lettering: disturb the comfortable, comfort the disturbed"),
    ["disturb the comfortable", "disturb the comfortable"], ["tusche auf papier", "ink on paper"]),
  w("bench", "painting", 2025, pic("IMG_6148.jpeg", 1536, 2048, "Painting of a figure in blue lying on a park bench"),
    ["auf der bank", "on the bench"], ["gouache auf papier", "gouache on paper"]),
  w("okay", "illustration", 2025, pic("IMG_6157.jpeg", 2048, 1431, "Pink line drawing of a crying creature on black, text: am i really okay with this?"),
    ["am i really okay with this?", "am i really okay with this?"], ["digitale zeichnung", "digital drawing"]),
  w("heart-letters", "zine", 2025, pic("IMG_6149.jpeg", 2048, 1536, "Hand holding a zine titled [broken] heart letters"),
    ["[broken] heart letters", "[broken] heart letters"], ["zine über liebe und schmerz", "a zine about love and pain"]),
  w("jeans", "drawing", 2024, pic("IMG_6155.jpeg", 1448, 2048, "Detailed pencil drawing of two people in jeans"),
    ["jeans", "jeans"], ["bleistift auf papier", "pencil on paper"]),
  w("sketch-zine", "zine", 2024, pic("IMG_6154.jpeg", 1448, 2048, "Pages from a small zine with simple line drawings"),
    ["kleines zine", "little zine"], ["fineliner-zeichnungen", "fineliner drawings"]),
  w("embrace", "drawing", 2024, pic("IMG_6146.png", 596, 842, "Line drawing of two people embracing"),
    ["umarmung", "embrace"], ["linienzeichnung", "line drawing"]),
];

export type DemoProduct = {
  slug: string;
  title: Localized;
  description: Localized;
  price: number;
  sizes: string[];
  images: DemoPic[];
  soldOut: boolean;
};

export const demoProducts: DemoProduct[] = [
  {
    slug: "blue-friends-shirt",
    title: { de: "Friends Shirt – hellblau", en: "Friends shirt – light blue" },
    description: {
      de: "Hellblaues Shirt mit handgedrucktem Motiv in Blau. Kleine Auflage, jedes Stück ein bisschen anders.\n\n(Preis und Text sind Platzhalter.)",
      en: "Light blue shirt with a hand-printed motif in blue. Small batch, every piece a little different.\n\n(Price and text are placeholders.)",
    },
    price: 30,
    sizes: ["S", "M", "L", "XL"],
    images: [pic("IMG_6145.jpeg", 1536, 2048, "Light blue t-shirt with a blue print of two figures")],
    soldOut: false,
  },
  {
    slug: "pink-script-shirt",
    title: { de: "Script Shirt – weiß/pink", en: "Script shirt – white/pink" },
    description: {
      de: "Weißes Shirt mit pinkem Schriftzug-Druck, von Hand im Siebdruck gedruckt.\n\n(Preis und Text sind Platzhalter.)",
      en: "White shirt with a pink lettering print, screen printed by hand.\n\n(Price and text are placeholders.)",
    },
    price: 30,
    sizes: ["S", "M", "L", "XL"],
    images: [pic("IMG_6147.jpeg", 1600, 1600, "White t-shirt with pink script print next to blue paint")],
    soldOut: false,
  },
];
