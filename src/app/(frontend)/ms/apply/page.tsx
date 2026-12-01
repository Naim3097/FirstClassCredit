import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import ApplyFormMs from "./ApplyFormMs";
import { getApplySettings, getSiteSettings } from "@/lib/content";
import { pdsHrefs } from "@/lib/pds";
import { toApplyConfig } from "@/lib/applyConfig";

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/apply",
    locale: "ms",
    title: "Mohon Pembiayaan | First Class Credit",
    description:
      "Mulakan permohonan Sewa Beli motosikal atau telefon pintar anda dalam talian. Kelulusan awal dalam masa 24-48 jam.",
  });
}

export default async function ApplyPageMs() {
  const [settings, siteSettings] = await Promise.all([
    getApplySettings("ms"),
    getSiteSettings("ms"),
  ]);
  const config = toApplyConfig(settings, {
    motorcycle: "Pembiayaan Sewa Beli Motosikal First Class",
    smartphone: "Pembiayaan Sewa Beli Telefon Pintar First Class",
  });
  return <ApplyFormMs config={config} pdsHrefs={pdsHrefs(siteSettings)} />;
}
