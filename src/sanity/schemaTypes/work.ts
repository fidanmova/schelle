import { defineField, defineType } from "sanity";

export const workKinds = [
  { title: "Comic", value: "comic" },
  { title: "Zine", value: "zine" },
  { title: "Zeichnung / Drawing", value: "drawing" },
  { title: "Malerei / Painting", value: "painting" },
  { title: "Illustration", value: "illustration" },
  { title: "Druck / Print", value: "print" },
];

/** One picture on the homepage overview. */
export const work = defineType({
  name: "work",
  title: "Arbeit / Work",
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
      name: "image",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Bildbeschreibung / Alt text", type: "string" })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "kind", title: "Art / Kind", type: "string", options: { list: workKinds } }),
    defineField({ name: "year", type: "number" }),
    defineField({ name: "caption", title: "Bildunterschrift / Caption", type: "localeString" }),
    defineField({ name: "sortOrder", title: "Reihenfolge / Sort order", type: "number" }),
  ],
  preview: { select: { title: "title.de", subtitle: "kind", media: "image" } },
});
