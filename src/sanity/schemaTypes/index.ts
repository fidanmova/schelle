import type { SchemaTypeDefinition } from "sanity";

import { localeString, localeText } from "./locale";
import { product } from "./product";
import { siteSettings } from "./siteSettings";
import { work } from "./work";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [localeString, localeText, siteSettings, work, product],
};
