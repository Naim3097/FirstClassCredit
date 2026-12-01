import type { GlobalConfig } from "payload";
import { revalidateGlobalHooks } from "../lib/revalidate";

/**
 * The section header above the phone lineup cards on the Smartphone HP
 * Financing page. The cards themselves live in the Smartphone Products
 * collection; this is the eyebrow/heading/intro that sits above them.
 */
/**
 * A localized default. A plain string `defaultValue` is shared by every locale,
 * so the Malay fields would seed with English copy — this picks per locale.
 */
const byLocale =
  (copy: Record<string, string>) =>
  ({ locale }: { locale?: string }) =>
    copy[locale ?? "en"] ?? copy.en;

export const SmartphoneLineup: GlobalConfig = {
  slug: "smartphone-lineup",
  ...revalidateGlobalHooks,
  label: "Smartphone Lineup Section",
  access: { read: () => true },
  admin: {
    group: "Content",
    description:
      "Heading and intro above the smartphone lineup cards. Edit the cards themselves under Smartphone Products.",
  },
  fields: [
    {
      name: "eyebrow",
      type: "text",
      localized: true,
      defaultValue: byLocale({
        en: "The Lineup",
        ms: "Barisan Produk",
      }),
      admin: { description: "Small gold label above the heading." },
    },
    {
      name: "heading",
      type: "textarea",
      localized: true,
      required: true,
      defaultValue: byLocale({
        en: "The Complete iPhone 17 Lineup, Ready for You",
        ms: "iPhone 17 Full Lineup, Sedia untuk Anda",
      }),
      admin: { description: "Line breaks are preserved." },
    },
    {
      name: "intro",
      type: "textarea",
      localized: true,
      defaultValue: byLocale({
        en: "Choose your perfect model. Apply today and upgrade to Apple's most advanced iPhones yet.",
        ms: "Pilih model yang sesuai untuk anda. Mohon hari ini dan naik taraf ke iPhone paling canggih daripada Apple setakat ini.",
      }),
      admin: { description: "Short paragraph under the heading." },
    },
  ],
};
