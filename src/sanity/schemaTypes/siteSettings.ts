import { defineField, defineType } from "sanity";

export const siteSettings = defineType({
  name: "siteSettings",
  title: "Einstellungen / Settings",
  type: "document",
  groups: [
    { name: "general", title: "Allgemein", default: true },
    { name: "about", title: "Über mich" },
    { name: "legal", title: "Rechtliches" },
  ],
  fields: [
    defineField({
      name: "background",
      title: "Hintergrundfarbe / Background colour",
      description: "Startfarbe – Besucher können umschalten. Rot ist nur für Hervorhebungen. / Default – visitors can switch. Red is only for highlights.",
      type: "string",
      options: {
        list: [
          { title: "Sand (#E9DFDF)", value: "sand" },
          { title: "Rosa (#FF99D8)", value: "rosa" },
          { title: "Hellrosa / Light pink (#F2D2DD)", value: "blush" },
        ],
        layout: "radio",
      },
      initialValue: "sand",
      group: "general",
    }),
    defineField({ name: "intro", title: "Startseite – Intro", type: "localeString", group: "general" }),
    defineField({
      name: "instagram",
      title: "Instagram-Name (ohne @)",
      type: "string",
      group: "general",
    }),
    defineField({ name: "email", title: "E-Mail", type: "string", group: "general" }),
    defineField({ name: "aboutText", title: "Über-mich-Text", type: "localeText", group: "about" }),
    defineField({
      name: "portrait",
      title: "Selbstporträt",
      type: "image",
      fields: [defineField({ name: "alt", title: "Alt text", type: "string" })],
      group: "about",
    }),
    defineField({ name: "imprint", title: "Impressum", type: "localeText", group: "legal" }),
    defineField({ name: "privacy", title: "Datenschutzerklärung", type: "localeText", group: "legal" }),
    defineField({ name: "terms", title: "AGB & Widerruf", type: "localeText", group: "legal" }),
  ],
});
