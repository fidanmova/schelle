import { defineField, defineType } from "sanity";

/** A short text in German and English. */
export const localeString = defineType({
  name: "localeString",
  title: "Text (DE / EN)",
  type: "object",
  fields: [
    defineField({ name: "de", title: "Deutsch", type: "string" }),
    defineField({ name: "en", title: "English", type: "string" }),
  ],
});

/** A longer text in German and English. Empty lines start a new paragraph. */
export const localeText = defineType({
  name: "localeText",
  title: "Long text (DE / EN)",
  type: "object",
  fields: [
    defineField({ name: "de", title: "Deutsch", type: "text", rows: 6 }),
    defineField({ name: "en", title: "English", type: "text", rows: 6 }),
  ],
});
