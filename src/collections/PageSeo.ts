import type { CollectionConfig } from "payload";
import { revalidateHooks } from "@/lib/revalidate";
import { PAGE_PATHS } from "@/fields/pagePaths";

/**
 * Search-engine title and description for each fixed page on the site.
 *
 * One document per page, holding both languages: the English fields drive
 * `/about`, the Malay fields drive `/ms/about`. A page with no document here
 * (or with a field left blank) falls back to the copy hardcoded in its route,
 * so the site is never left without a title.
 */
export const PageSeo: CollectionConfig = {
  slug: "page-seo",
  ...revalidateHooks,
  labels: { singular: "Page SEO", plural: "Page SEO" },
  access: { read: () => true },
  admin: {
    useAsTitle: "path",
    defaultColumns: ["path", "title", "updatedAt"],
    group: "SEO",
    description:
      "Meta title and description for each page. Pick the page, then fill in both languages using the locale switcher.",
  },
  defaultSort: "path",
  fields: [
    {
      name: "path",
      type: "select",
      required: true,
      unique: true,
      index: true,
      options: [...PAGE_PATHS],
      admin: {
        description:
          "The page these tags apply to. Covers both languages — /about and /ms/about share this document.",
      },
    },
    {
      name: "title",
      type: "text",
      localized: true,
      admin: {
        description:
          "Browser tab and search-result headline. Aim for under 60 characters; longer titles get truncated by Google.",
      },
    },
    {
      name: "description",
      type: "textarea",
      localized: true,
      admin: {
        description:
          "The grey snippet under the title in search results. Aim for 120–160 characters.",
      },
    },
  ],
};
