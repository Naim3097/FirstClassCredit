import type { Metadata } from "next";

import type { Locale } from "@/lib/locale";
import type { PagePath } from "@/fields/pagePaths";
import { getPageSeo } from "@/lib/content";

/** The Malay site lives under /ms, so its canonical URLs carry the prefix. */
function canonicalFor(path: string, locale: Locale): string {
  if (locale !== "ms") return path;
  return `/ms${path === "/" ? "" : path}`;
}

/**
 * Title and description are mirrored into Open Graph and Twitter tags so a page
 * shared on WhatsApp or Facebook shows the same copy, with no extra work in the
 * admin panel.
 */
function compose({
  title,
  description,
  path,
  locale,
}: {
  title: string;
  description?: string;
  path: string;
  locale: Locale;
}): Metadata {
  return {
    title,
    description,
    alternates: { canonical: canonicalFor(path, locale) },
    openGraph: {
      title,
      description,
      type: "website",
      locale: locale === "ms" ? "ms_MY" : "en_MY",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

/** A blank field must not beat the fallback, so trim before choosing. */
function pick(override: string | null | undefined, fallback: string): string;
function pick(
  override: string | null | undefined,
  fallback: string | undefined,
): string | undefined;
function pick(override: string | null | undefined, fallback?: string) {
  return override?.trim() || fallback;
}

/** What both the Page SEO collection and the per-document group provide. */
export interface SeoOverride {
  title?: string | null;
  description?: string | null;
}

/**
 * Metadata for one of the site's fixed pages, read from the Page SEO
 * collection and falling back to the copy passed in by the route.
 *
 * The fallback matters: it keeps every page correctly titled before the CMS is
 * seeded, and it means an editor who fills in a title but leaves the
 * description blank gets the built-in description rather than an empty tag.
 */
export async function buildPageMetadata({
  path,
  locale,
  title,
  description,
}: {
  path: PagePath;
  locale: Locale;
  /** Used when the CMS has no document for this page, or the field is blank. */
  title: string;
  description?: string;
}): Promise<Metadata> {
  const seo = await getPageSeo(path, locale);
  return compose({
    title: pick(seo?.title, title),
    description: pick(seo?.description, description),
    path,
    locale,
  });
}

/**
 * Metadata for a page driven by its own document — a financing page or a blog
 * post. The override comes from the document's own SEO group; the fallback is
 * whatever the route derived from the document (its title, hero body, excerpt).
 */
export function buildDocMetadata({
  path,
  locale,
  seo,
  title,
  description,
}: {
  path: string;
  locale: Locale;
  seo?: SeoOverride | null;
  title: string;
  description?: string;
}): Metadata {
  return compose({
    title: pick(seo?.title, title),
    description: pick(seo?.description, description),
    path,
    locale,
  });
}
