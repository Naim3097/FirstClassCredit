import type { CollectionConfig } from "payload";

/**
 * Submissions from the Contact Us form.
 *
 * Unlike the content collections, this one is written by the public and read by
 * staff, so the access rules are inverted: nothing is readable without a login,
 * and `create` stays closed too. The form submits through a server action that
 * uses the Local API, which bypasses access control — so there is no public
 * REST endpoint that could be used to forge or read enquiries.
 *
 * Deliberately not localized: these are a customer's own words, not translated
 * content. `locale` records which language the form was submitted in.
 */
export const Enquiries: CollectionConfig = {
  slug: "enquiries",
  labels: { singular: "Enquiry", plural: "Enquiries" },
  admin: {
    useAsTitle: "name",
    defaultColumns: ["name", "enquiryType", "phone", "status", "createdAt"],
    group: "Enquiries",
    description: "Messages submitted through the Contact Us form.",
  },
  defaultSort: "-createdAt",
  fields: [
    {
      name: "name",
      type: "text",
      required: true,
    },
    {
      name: "email",
      type: "email",
      required: true,
    },
    {
      name: "phone",
      type: "text",
      required: true,
    },
    {
      name: "enquiryType",
      type: "select",
      required: true,
      options: [
        { label: "Motorcycle HP Financing", value: "motorcycle" },
        { label: "Smartphone HP Financing", value: "smartphone" },
        { label: "General Enquiry", value: "general" },
      ],
    },
    {
      name: "message",
      type: "textarea",
      required: true,
    },
    {
      name: "status",
      type: "select",
      defaultValue: "new",
      options: [
        { label: "New", value: "new" },
        { label: "In progress", value: "in-progress" },
        { label: "Closed", value: "closed" },
      ],
      admin: {
        position: "sidebar",
        description: "Track which enquiries have been followed up.",
      },
    },
    {
      name: "locale",
      type: "select",
      defaultValue: "en",
      options: [
        { label: "English", value: "en" },
        { label: "Bahasa Malaysia", value: "ms" },
      ],
      admin: {
        position: "sidebar",
        description: "Language the form was submitted in.",
        readOnly: true,
      },
    },
  ],
};
