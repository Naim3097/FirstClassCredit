import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import LegalDoc from "@/components/LegalDoc";
import LegalDocRich from "@/components/LegalDocRich";
import { getLegalPage } from "@/lib/content";
import { hasRichText } from "@/lib/richtext";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "../../privacy/page";

// BM Privacy Notice, so the EN | BM toggle no longer lands on a 404. Content
// comes from the CMS (BM where translated, English otherwise); without the CMS
// it shows the built-in English notice.

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/privacy",
    locale: "ms",
    title: "Notis Privasi | First Class Credit",
    description:
      "Cara First Class Credit mengumpul, menggunakan dan melindungi data peribadi anda di bawah Akta Perlindungan Data Peribadi 2010.",
  });
}

export default async function PrivacyMs() {
  const page = await getLegalPage("privacy", "ms");
  if (page && hasRichText(page.content)) {
    return (
      <LegalDocRich
        title={page.title || "Notis Privasi"}
        content={page.content!}
      />
    );
  }
  return (
    <LegalDoc
      title={page?.title || "Notis Privasi"}
      intro={PRIVACY_INTRO}
      sections={PRIVACY_SECTIONS}
    />
  );
}
