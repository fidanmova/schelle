"use client";

/** Embedded Sanity Studio, mounted at /studio. */

import { visionTool } from "@sanity/vision";
import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";

import { apiVersion, dataset, projectId } from "@/sanity/env";
import { schema } from "@/sanity/schemaTypes";
import { structure } from "@/sanity/structure";

export default defineConfig({
  basePath: "/studio",
  title: "Jelle",
  projectId,
  dataset,
  schema: {
    types: schema.types,
    // Site settings is a singleton — hide it from the "Create" menu.
    templates: (prev) => prev.filter((t) => t.schemaType !== "siteSettings"),
  },
  plugins: [structureTool({ structure }), visionTool({ defaultApiVersion: apiVersion })],
});
