/**
 * Every fixed route on the public site, keyed by its English path. The Malay
 * route (`/ms/...`) shares the entry — the two languages are the `en` and `ms`
 * locales of the same Page SEO document, not separate documents.
 *
 * Product and blog pages are absent on purpose: those are driven by their own
 * documents, so their SEO override lives on the document itself.
 */
export const PAGE_PATHS = [
  { label: "Home (/)", value: "/" },
  { label: "About (/about)", value: "/about" },
  { label: "Apply (/apply)", value: "/apply" },
  { label: "Contact (/contact)", value: "/contact" },
  { label: "Motorcycle HP Financing (/financing-hp)", value: "/financing-hp" },
  { label: "Smartphone HP Financing (/objective-financing)", value: "/objective-financing" },
  { label: "Resources (/resources)", value: "/resources" },
  { label: "Privacy Notice (/privacy)", value: "/privacy" },
  { label: "Terms of Service (/terms)", value: "/terms" },
] as const;

export type PagePath = (typeof PAGE_PATHS)[number]["value"];
