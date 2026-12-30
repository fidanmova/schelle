/**
 * Sanity environment. Only NEXT_PUBLIC_* values live here — never a token.
 */

export const apiVersion =
  process.env.NEXT_PUBLIC_SANITY_API_VERSION || "2025-10-01";

export const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET || "production";

export const projectId =
  process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "placeholder";

/** False until a real Sanity project id is set in .env.local. */
export const sanityConfigured = projectId !== "placeholder";
