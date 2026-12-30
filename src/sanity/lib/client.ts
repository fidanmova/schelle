import { createClient } from "next-sanity";

import { apiVersion, dataset, projectId, sanityConfigured } from "@/sanity/env";

/** Read-only public client (no token). */
export const client = createClient({
  projectId,
  dataset,
  apiVersion,
  useCdn: true,
  perspective: "published",
});

/**
 * Server-side read. Returns `fallback` when Sanity isn't configured yet or the
 * request fails, so the site always renders.
 */
export async function sanityFetch<T>(
  query: string,
  params: Record<string, unknown> = {},
  fallback: T,
): Promise<T> {
  if (!sanityConfigured) return fallback;
  try {
    const result = await client.fetch<T>(query, params, {
      next: { revalidate: 60 },
    });
    return result ?? fallback;
  } catch (error) {
    console.error("[sanityFetch] request failed:", error);
    return fallback;
  }
}
