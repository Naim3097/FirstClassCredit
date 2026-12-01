import type { Document, SiteSetting } from "@/payload-types";

export type PdsProduct = "motorcycle" | "smartphone";

/** The PDFs shipped in /public — used until a file is set in the CMS. */
export const DEFAULT_PDS: Record<PdsProduct, string> = {
  motorcycle: "/motorcycle-hp-pds.pdf",
  smartphone: "/smartphone-hp-pds.pdf",
};

/** URL of an upload field value, when it is populated (depth ≥ 1). */
export function documentUrl(
  file: number | Document | null | undefined,
): string | null {
  return file && typeof file === "object" && file.url ? file.url : null;
}

/**
 * Resolves a product's PDS link from Site Settings: the uploaded file wins,
 * then the URL field, then the built-in PDF. `settings` must be fetched with
 * depth ≥ 1 so the upload is populated.
 */
export function pdsHref(
  settings: SiteSetting | null | undefined,
  product: PdsProduct,
): string {
  const file =
    product === "motorcycle" ? settings?.motorcyclePds : settings?.smartphonePds;
  const url =
    product === "motorcycle"
      ? settings?.motorcyclePdsUrl
      : settings?.smartphonePdsUrl;
  return documentUrl(file) || url || DEFAULT_PDS[product];
}

/** Both products' PDS links — handy for client components. */
export function pdsHrefs(
  settings: SiteSetting | null | undefined,
): Record<PdsProduct, string> {
  return {
    motorcycle: pdsHref(settings, "motorcycle"),
    smartphone: pdsHref(settings, "smartphone"),
  };
}
