import Image from "next/image";
import Link from "next/link";
import LoanCalculator from "@/components/LoanCalculator";
import FAQAccordion from "@/components/FAQAccordion";
import EligibilitySection from "@/components/EligibilitySection";
import { mapEligibilityRows } from "@/components/eligibilityData";
import { faqsToItems } from "@/components/faqItems";
import {
  getEligibility,
  getSiteSettings,
  getSmartphoneProducts,
  getFAQs,
} from "@/lib/content";
import { smartphoneFAQ } from "@/data/smartphoneFAQ";
import { Reveal, StaggerChildren } from "@/components/ScrollAnimations";
import PageBanner from "@/components/PageBanner";
import ApplySteps from "@/components/ApplySteps";

const APPLY_HREF = "/apply?type=smartphone";

const phoneIcon = (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
    <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
    <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
  </svg>
);

// Built-in lineup — used until smartphone products are added in the CMS.
const FALLBACK_LINEUP = [
  { name: "iPhone 17e", desc: "Sleek, ultra-slim, and packed with essential next-gen features.", img: "/iphone-17e.jpg", href: APPLY_HREF },
  { name: "iPhone 17", desc: "The perfect balance of power and everyday design.", img: "/iphone-17.jpg", href: APPLY_HREF },
  { name: "iPhone 17 Pro", desc: "Pro-level cameras and ultimate performance in a premium titanium finish.", img: "/iphone-17-pro.jpg", href: APPLY_HREF },
  { name: "iPhone 17 Pro Max", desc: "The ultimate iPhone experience with the largest display and maximum power.", img: "/iphone-17-pro-max.jpg", href: APPLY_HREF },
];

const FALLBACK_ELIGIBILITY = [
  { icon: "person", label: "Nationality", value: "Malaysian Citizen" },
  { icon: "calendar", label: "Age", value: "18 to 65 years old" },
  { icon: "income", label: "Minimum Income", value: "RM1,300 basic monthly salary" },
  {
    icon: "document",
    label: "Documents",
    value:
      "Copy of NRIC, latest 3 months’ payslips or latest EPF statement, latest 3 months’ salary crediting bank statements and bank proof",
  },
];

export default async function SmartphoneFinancing() {
  const [elig, settings, products, faqs] = await Promise.all([
    getEligibility("en"),
    getSiteSettings("en"),
    getSmartphoneProducts("en"),
    getFAQs("en", "smartphone-page"),
  ]);
  const faqItems = faqs.length > 0 ? faqsToItems(faqs) : smartphoneFAQ;
  const eligGroup = elig?.smartphone;
  const eligRows = eligGroup?.rows?.length
    ? mapEligibilityRows(eligGroup)
    : FALLBACK_ELIGIBILITY;
  const smartphonePds = settings?.smartphonePdsUrl || "/smartphone-hp-pds.pdf";
  const lineup =
    products.length > 0
      ? products.map((p) => ({
          name: p.name,
          desc: p.description,
          img:
            typeof p.image === "object" && p.image?.url
              ? p.image.url
              : "/iphone-17.jpg",
          href: p.applyHref || APPLY_HREF,
        }))
      : FALLBACK_LINEUP;
  return (
    <>
      {/* ===== SP-S01 HERO ===== */}
      <PageBanner
        eyebrow="First Class Smartphone HP Financing"
        eyebrowClassName="text-[#FCDB81]"
        title={
          <>
            The Smart Way to<br className="hidden sm:block" /> Upgrade Your Phone
          </>
        }
        body="Fast, transparent financing for the latest flagship devices. Enjoy flexible monthly payments for up to 36 months."
        image="/smartphone-page-banner.avif"
        mobileImage="/smartphone-page-banner-mobile.avif"
        artwork
      >
        <a
          href={APPLY_HREF}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 md:px-7 py-3 md:py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33]"
        >
          Apply Now
        </a>
      </PageBanner>

      {/* ===== SP-S02 WHY US ===== */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-14 items-start">
            <Reveal className="lg:col-span-3">
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-[#272A33] leading-[1.15] tracking-tight mb-5">
                Why Choose<br /> First Class Credit?
              </h2>
              <div className="w-12 h-[3px] bg-[#2C76BB] rounded-full" />
            </Reveal>

            <StaggerChildren className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8">
              {[
                {
                  title: "Competitive Fixed Rate",
                  desc: "A locked-in fixed flat rate so you can plan your monthly cash flow without any surprise fluctuations.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 20V12M10 20V4M16 20v-6M22 20H2" />
                    </svg>
                  ),
                },
                {
                  title: "Low Upfront Cost",
                  desc: "Get your hands on premium smartphones without draining your savings.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2.5" y="6" width="19" height="12" rx="2" />
                      <circle cx="12" cy="12" r="2.5" />
                    </svg>
                  ),
                },
                {
                  title: "Quick Turnaround",
                  desc: "Pre-approval status within 24–48 hours of document submission.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </svg>
                  ),
                },
                {
                  title: "100% Genuine Devices",
                  desc: "All smartphones are guaranteed authentic, brand new, and come with standard manufacturer warranties.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2.5l8 3v6c0 4.5-3.5 8.5-8 10-4.5-1.5-8-5.5-8-10v-6l8-3z" />
                      <path d="M9 12l2 2 4-4" />
                    </svg>
                  ),
                },
              ].map((c) => (
                <div key={c.title}>
                  <div className="w-14 h-14 rounded-full bg-[#E8F1FB] flex items-center justify-center mb-5">
                    {c.icon}
                  </div>
                  <h4 className="text-[16px] md:text-[17px] font-semibold text-[#272A33] mb-3">
                    {c.title}
                  </h4>
                  <p className="text-[13.5px] md:text-[14px] text-[var(--text-secondary)] leading-relaxed">
                    {c.desc}
                  </p>
                </div>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* ===== SP-S03 iPHONE 17 LINEUP ===== */}
      <section className="relative py-16 md:py-24 bg-[#0d2461] overflow-hidden">
        <div
          className="absolute inset-0 pointer-events-none opacity-30"
          aria-hidden
          style={{ background: "radial-gradient(ellipse at 80% 0%, rgba(71,167,221,0.25) 0%, transparent 60%)" }}
        />
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <Reveal className="text-center mb-10 md:mb-14 max-w-[640px] mx-auto">
            <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[2.5px] text-[#FCDB81] mb-3 md:mb-4">
              The Lineup
            </p>
            <h2 className="text-[26px] md:text-[34px] lg:text-[40px] font-bold text-white leading-[1.1] tracking-tight mb-4">
              The Complete iPhone 17 Lineup, Ready for You
            </h2>
            <p className="text-[14px] md:text-[15px] text-white/65 leading-relaxed">
              Choose your perfect model. Apply today and upgrade to Apple&apos;s
              most advanced iPhones yet.
            </p>
          </Reveal>

          <StaggerChildren className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 md:gap-6">
            {lineup.map((d) => (
              <div
                key={d.name}
                className="group relative bg-white rounded-2xl overflow-hidden flex flex-col shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1"
              >
                {/* Device image */}
                <div className="relative aspect-[16/10] bg-[#f4f6fb] overflow-hidden">
                  <Image
                    src={d.img}
                    alt={d.name}
                    fill
                    sizes="(max-width: 1024px) 50vw, 25vw"
                    className="object-cover object-center transition-transform duration-500 group-hover:scale-[1.04]"
                  />
                </div>
                {/* Content */}
                <div className="p-4 md:p-6 flex flex-col flex-1">
                  <h3 className="text-[15px] sm:text-[17px] md:text-[19px] font-bold text-[#0d2461] mb-2 leading-snug">
                    {d.name}
                  </h3>
                  <p className="text-[12px] md:text-[13.5px] text-[var(--text-secondary)] leading-relaxed mb-5 flex-1">
                    {d.desc}
                  </p>
                  <a
                    href={d.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center px-4 py-2.5 bg-[#EE4720] text-white text-[13px] md:text-[13.5px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-full"
                  >
                    Apply Now
                  </a>
                </div>
              </div>
            ))}
          </StaggerChildren>
        </div>
      </section>

      {/* ===== SP-S04 ELIGIBILITY (CMS) ===== */}
      <EligibilitySection
        eyebrow={eligGroup?.eyebrow || "Before You Apply"}
        heading={eligGroup?.heading || "Eligibility &\nDocuments"}
        intro={
          eligGroup?.intro ||
          "Make sure you meet the requirements below before you start your application."
        }
        checkLabel="Check If You Qualify"
        checkHref="/apply?type=smartphone"
        pdsLabel="View the Product Disclosure Sheet (PDS)"
        pdsHref={smartphonePds}
        rows={eligRows}
      />

      {/* ===== SP-S05 CALCULATOR ===== */}
      <section
        className="py-14 md:py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d2461 0%, #1a3a7c 40%, #2C76BB 100%)" }}
      >
        <div className="absolute inset-0 pointer-events-none" aria-hidden style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(71,167,221,0.18) 0%, transparent 65%)" }} />
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-4">
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[2.5px] text-[#47A7DD] mb-3 md:mb-4">
                Plan Your Budget
              </p>
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-white leading-[1.15] tracking-tight mb-4 md:mb-5">
                See How It Fits<br /> Your Plan
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/65 leading-relaxed max-w-md mb-5 md:mb-6">
                Use our calculator to estimate your monthly instalments. Adjust
                the amount financed and tenure to find a repayment plan that
                suits you.
              </p>
              <p className="text-[12px] md:text-[13px] text-white/40 italic">
                *Based on a fixed rate of 10.00% per annum (flat).
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <LoanCalculator
                minAmount={3000}
                maxAmount={10000}
                step={500}
                defaultAmount={4000}
                tenures={[12, 24, 36]}
                defaultTenure={24}
                pdsHref={smartphonePds}
              />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== SP-S06 HOW TO APPLY ===== */}
      <ApplySteps
        heading="How to Apply for Smartphone Financing in 3 Simple Steps"
        steps={[
          {
            title: "Apply Online in 5 Minutes",
            desc: "Click “Apply Now” to fill in a short form with your chosen smartphone model and personal details.",
            icon: "form",
          },
          {
            title: "Get Pre-Approved via WhatsApp",
            desc: "Our team reviews your application and contacts you on WhatsApp within 24–48 hours. Still comparing phones? You can switch models before signing.",
            icon: "whatsapp",
          },
          {
            title: "Sign & Collect",
            desc: "Sign your agreement, make your upfront payment, and collect your new smartphone.",
            icon: "phoneCheck",
          },
        ]}
        ctaLabel="Apply Now"
        ctaHref={APPLY_HREF}
      />

      {/* ===== SP-S07 FAQ ===== */}
      <section className="py-14 md:py-20 bg-[#f7f4ef]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4">
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-[#272A33] leading-[1.15] tracking-tight mb-5">
                Frequently Asked<br /> Questions
              </h2>
              <div className="w-12 h-[3px] bg-[#2C76BB] rounded-full mb-6" />
              <Link
                href="/resources"
                className="inline-flex items-center gap-1.5 text-[#2C76BB] text-[14px] font-semibold hover:text-[#253A7D] transition-colors"
              >
                See All FAQs
              </Link>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <div className="bg-white rounded-2xl px-5 md:px-8 py-2 md:py-3 shadow-[0_10px_40px_-20px_rgba(13,36,97,0.15)]">
                <FAQAccordion items={faqItems} />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== SP-S08 CTA ===== */}
      <section className="relative overflow-hidden py-9 md:py-11" style={{ background: "linear-gradient(135deg, #0d2461 0%, #1a3a7c 40%, #2C76BB 100%)" }}>
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4 md:gap-5">
                <div className="hidden md:flex w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/30 items-center justify-center flex-shrink-0 text-white">
                  {phoneIcon}
                </div>
                <div>
                  <h2 className="text-[20px] md:text-[24px] lg:text-[26px] font-semibold text-white leading-snug tracking-tight">
                    Ready to Upgrade Your Phone?
                  </h2>
                  <p className="text-[13px] md:text-[14px] text-white/65 mt-1">
                    Start your application in just 5 minutes.
                  </p>
                </div>
              </div>
              <a
                href={APPLY_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-fit"
              >
                Apply Now
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
