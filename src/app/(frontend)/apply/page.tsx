import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ApplyForm from "./ApplyForm";
import { getApplySettings, getSiteSettings } from "@/lib/content";
import { pdsHrefs } from "@/lib/pds";
import { toApplyConfig } from "@/lib/applyConfig";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/apply",
    locale: "en",
    title: "Apply for Financing | First Class Credit",
    description:
      "Start your motorcycle or smartphone hire purchase application online. Pre-approval within 24-48 hours.",
  });
}

export default async function ApplyPage() {
  const [settings, siteSettings] = await Promise.all([
    getApplySettings("en"),
    getSiteSettings("en"),
  ]);
  const config = toApplyConfig(settings, {
    motorcycle: "First Class Motorcycle HP Financing",
    smartphone: "First Class Smartphone HP Financing",
  });
  return <ApplyForm config={config} pdsHrefs={pdsHrefs(siteSettings)} />;
}
