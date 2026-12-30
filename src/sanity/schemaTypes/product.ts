import { defineArrayMember, defineField, defineType } from "sanity";

/** A shirt (or anything else) for sale. */
export const product = defineType({
  name: "product",
  title: "Produkt / Product",
  type: "document",
  fields: [
    defineField({ name: "title", type: "localeString", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      type: "slug",
      options: { source: "title.de", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "price",
      title: "Preis in € / Price in €",
      type: "number",
      validation: (r) => r.required().positive(),
    }),
    defineField({
      name: "sizes",
      title: "Größen / Sizes",
      description: "Leer lassen für Artikel ohne Größe. / Leave empty for items without sizes.",
      type: "array",
      of: [defineArrayMember({ type: "string" })],
      options: { layout: "tags" },
      initialValue: ["S", "M", "L", "XL"],
    }),
    defineField({
      name: "images",
      title: "Bilder / Images",
      type: "array",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
        }),
      ],
      validation: (r) => r.min(1),
    }),
    defineField({ name: "description", title: "Beschreibung / Description", type: "localeText" }),
    defineField({ name: "soldOut", title: "Ausverkauft / Sold out", type: "boolean", initialValue: false }),
    defineField({ name: "sortOrder", title: "Reihenfolge / Sort order", type: "number" }),
  ],
  preview: { select: { title: "title.de", subtitle: "price", media: "images.0" } },
});
