import type { CollectionConfig } from "payload";
import { revalidateHooks } from "@/lib/revalidate";

/**
 * PDF files linked from the site — mainly the Product Disclosure Sheets.
 * Files can be uploaded here, or straight from the upload fields in
 * Site Settings → PDS Links and on each Financing Page.
 */
export const Documents: CollectionConfig = {
  slug: "documents",
  ...revalidateHooks,
  labels: { singular: "Document", plural: "Documents" },
  access: {
    read: () => true,
  },
  admin: {
    useAsTitle: "title",
    defaultColumns: ["title", "filename", "updatedAt"],
    group: "Library",
    description:
      "PDF files such as Product Disclosure Sheets. To replace a PDS, upload the new file and select it in Site Settings → PDS Links.",
  },
  upload: {
    // Storage is handled by the Vercel Blob adapter (see payload.config.ts).
    mimeTypes: ["application/pdf"],
  },
  fields: [
    {
      name: "title",
      type: "text",
      required: true,
      admin: {
        description: 'For finding the file in the admin, e.g. "Motorcycle PDS (Oct 2026)".',
      },
    },
  ],
};
