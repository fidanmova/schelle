import type { StructureResolver } from "sanity/structure";

export const structure: StructureResolver = (S) =>
  S.list()
    .title("Inhalt / Content")
    .items([
      S.listItem()
        .title("Einstellungen / Settings")
        .id("siteSettings")
        .child(S.document().schemaType("siteSettings").documentId("siteSettings")),
      S.divider(),
      S.documentTypeListItem("work").title("Arbeiten / Work"),
      S.documentTypeListItem("product").title("Shop"),
    ]);
