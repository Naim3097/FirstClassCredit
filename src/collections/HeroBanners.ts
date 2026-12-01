import type { CollectionConfig } from "payload";
import { revalidateHooks } from "@/lib/revalidate";

export const HeroBanners: CollectionConfig = {
  slug: "hero-banners",
  ...revalidateHooks,
  labels: {
    singular: "Hero Banner",
    plural: "Hero Banners",
  },
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "internalName",
    defaultColumns: ["internalName", "order", "enabled"],
    group: "Homepage",
    description:
      "Slides in the homepage hero carousel. Drag order via the Order field. EN/BM edited with the language switch.",
  },
  defaultSort: "order",
  fields: [
    {
      name: "internalName",
      type: "text",
      required: true,
      label: "Internal name",
      admin: {
        description: "Only shown in the admin — not on the website.",
      },
    },
    {
      name: "enabled",
      type: "checkbox",
      defaultValue: true,
      label: "Show on site",
    },
    {
      name: "order",
      type: "number",
      defaultValue: 0,
      admin: {
        description: "Lower numbers appear first.",
        step: 1,
      },
    },
    {
      name: "accent",
      type: "select",
      required: true,
      defaultValue: "sky",
      options: [
        { label: "Sky blue (motorcycle style)", value: "sky" },
        { label: "Gold (smartphone style)", value: "gold" },
      ],
      admin: {
        // The light banner design uses one eyebrow colour for every slide.
        // Kept (hidden) so existing banners and the database column stay valid.
        hidden: true,
      },
    },
    {
      name: "eyebrow",
      type: "text",
      localized: true,
      required: true,
      admin: {
        description: "Small uppercase label above the title.",
      },
    },
    {
      name: "title",
      type: "textarea",
      localized: true,
      required: true,
      admin: {
        description: "Main headline. Press Enter for a line break.",
      },
    },
    {
      name: "body",
      type: "textarea",
      localized: true,
      required: true,
    },
    {
      name: "disclaimer",
      type: "text",
      localized: true,
      admin: {
        description:
          'Optional small print under the buttons, e.g. "*T&C apply". Leave blank to hide.',
      },
    },
    {
      name: "backgroundImage",
      type: "upload",
      relationTo: "media",
      required: true,
      label: "Banner image (desktop)",
      admin: {
        description:
          "2560 × 906 px. Keep the left side light and the visual on the right — the text sits on the left.",
      },
    },
    {
      name: "mobileBackgroundImage",
      type: "upload",
      relationTo: "media",
      label: "Banner image (mobile)",
      admin: {
        description:
          "812 × 1937 px portrait. Keep the top light — the text sits at the top on phones. Falls back to the desktop image when empty.",
      },
    },
    {
      name: "applyHref",
      type: "text",
      required: true,
      defaultValue: "/apply",
      admin: {
        description: 'Destination for the "Apply Now" button.',
      },
    },
    {
      name: "howItWorksHref",
      type: "text",
      required: true,
      defaultValue: "/financing-hp",
      admin: {
        description: 'Destination for the "How It Works" button.',
      },
    },
  ],
};
