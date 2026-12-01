import type { Metadata } from "next";
import localFont from "next/font/local";
import Script from "next/script";
import "./globals.css";
import LayoutShell from "@/components/LayoutShell";
import type { NavServices } from "@/components/Navbar";
import { getSiteSettings, getServices } from "@/lib/content";

const plusJakartaSans = localFont({
  src: [
    {
      path: "../../fonts/PlusJakartaSans-VariableFont_wght.ttf",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../../fonts/PlusJakartaSans-Italic-VariableFont_wght.ttf",
      style: "italic",
      weight: "200 800",
    },
  ],
  display: "swap",
  variable: "--font-plus-jakarta",
});

// Safety net beneath the on-demand revalidation in src/lib/revalidate.ts:
// pages are rebuilt at most once a minute if a hook ever fails to fire. Route
// segment config cascades, so this covers every page in the (frontend) group.
export const revalidate = 60;

export const metadata: Metadata = {
  title: "First Class Credit | Motorcycle Hire Purchase Financing in Malaysia",
  description:
    "Turn your two-wheeled goals into reality with hassle-free HP financing. Flexible repayments up to 60 months, pre-approval within 24-48 hours.",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Non-localized contact details for the footer & WhatsApp button. Localized
  // labels (nav, hours "days") stay in-component. Returns null until seeded,
  // in which case the components use their built-in defaults.
  const settings = await getSiteSettings();

  // Services dropdown is localized, so fetch both languages for the client nav.
  const [servicesEn, servicesMs] = await Promise.all([
    getServices("en"),
    getServices("ms"),
  ]);
  const services: NavServices = {
    en: servicesEn.map((s) => ({ name: s.name, href: s.href })),
    ms: servicesMs.map((s) => ({ name: s.name, href: s.href })),
  };

  return (
    <html lang="en" className={`${plusJakartaSans.variable} h-full antialiased`}>
      <body className={`${plusJakartaSans.className} min-h-full flex flex-col`}>
        <LayoutShell settings={settings} services={services}>
          {children}
        </LayoutShell>
        {/* Google tag (gtag.js) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-DMKL382EXF"
          strategy="afterInteractive"
        />
        <Script id="google-tag" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-DMKL382EXF');
          `}
        </Script>
        {/* Microsoft Clarity */}
        <Script id="microsoft-clarity" strategy="afterInteractive">
          {`
            (function(c,l,a,r,i,t,y){
              c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
              t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
              y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
            })(window, document, "clarity", "script", "yr7q8o8cec");
          `}
        </Script>
      </body>
    </html>
  );
}
