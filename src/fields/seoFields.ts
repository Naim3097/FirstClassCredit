import type { Field } from "payload";

/**
 * Per-document search-engine overrides, for content types that already derive
 * a title and description from their own fields (financing pages, blog posts).
 *
 * Both fields are optional: left blank, the route falls back to the copy it
 * already used — the page title and hero body, or the article title and
 * excerpt. Fixed pages use the Page SEO collection instead.
 */
export const seoField: Field = {
  type: "collapsible",
  label: "SEO",
  admin: {
    initCollapsed: true,
    description:
      "Optional. Leave blank to use the page's own title and intro copy.",
  },
  fields: [
    {
      name: "seo",
      type: "group",
      label: false,
      fields: [
        {
          name: "title",
          type: "text",
          localized: true,
          admin: {
            description:
              "Overrides the browser tab and search-result headline. Aim for under 60 characters.",
          },
        },
        {
          name: "description",
          type: "textarea",
          localized: true,
          admin: {
            description:
              "Overrides the grey snippet under the title in search results. Aim for 120–160 characters.",
          },
        },
      ],
    },
  ],
};
