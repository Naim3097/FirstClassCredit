import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import LegalDoc from "@/components/LegalDoc";
import LegalDocRich from "@/components/LegalDocRich";
import { getLegalPage } from "@/lib/content";
import { hasRichText } from "@/lib/richtext";
import { TERMS_SECTIONS } from "../../terms/page";

// BM Terms of Service, so the EN | BM toggle no longer lands on a 404. Content
// comes from the CMS (BM where translated, English otherwise); without the CMS
// it shows the built-in English terms.

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/terms",
    locale: "ms",
    title: "Terma Perkhidmatan | First Class Credit",
    description:
      "Terma yang mengawal penggunaan laman web dan perkhidmatan pembiayaan First Class Credit.",
  });
}

export default async function TermsMs() {
  const page = await getLegalPage("terms", "ms");
  if (page && hasRichText(page.content)) {
    return (
      <LegalDocRich
        title={page.title || "Terma Perkhidmatan"}
        content={page.content!}
      />
    );
  }
  return (
    <LegalDoc
      title={page?.title || "Terma Perkhidmatan"}
      sections={TERMS_SECTIONS}
    />
  );
}
