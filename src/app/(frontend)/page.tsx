import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import FAQTabs from "@/components/FAQTabs";
import RepresentativeExample from "@/components/RepresentativeExample";
import ImpactShowcase from "@/components/ImpactShowcase";
import HomeHero, { type HeroSlide } from "@/components/home/HomeHero";
import HomeTestimonials from "@/components/home/HomeTestimonials";
import FinancingSolutions from "@/components/home/FinancingSolutions";
import WhyFinanceWithUs from "@/components/home/WhyFinanceWithUs";
import { bannersToSlides } from "@/components/home/heroSlides";
import { mapImpact } from "@/components/home/impactData";
import { faqsToItems } from "@/components/faqItems";
import {
  getHeroBanners,
  getHomeImpact,
  getTestimonials,
  getFAQs,
} from "@/lib/content";
import { smartphoneHomeFAQ } from "@/data/smartphoneFAQ";
import { Reveal } from "@/components/ScrollAnimations";

// Built-in slides — used until hero banners are added in the CMS.
const FALLBACK_SLIDES: HeroSlide[] = [
  {
    key: "motorcycle",
    eyebrow: "First Class Motorcycle Hire Purchase Financing",
    title: "Easy, Fixed-Rate\nMotorcycle Financing",
    body: "Finance up to 100%* of your motorcycle with fixed interest rates, terms up to 60 months, and zero surprises.",
    disclaimer: "*T&C apply",
    bg: "/home-banner-motorcycle.avif",
    bgMobile: "/home-banner-motorcycle-mobile.avif",
    applyHref: "/apply",
    howHref: "/financing-hp",
    applyLabel: "Apply Now",
    howLabel: "How It Works",
  },
  {
    key: "smartphone",
    eyebrow: "First Class Smartphone Hire Purchase Financing",
    title: "Smart Financing for\nYour Next Smartphone",
    body: "Upgrade your smartphone easily with hassle-free, accessible payment plans from First Class Credit across Kuching and beyond.",
    bg: "/home-banner-phone.avif",
    bgMobile: "/home-banner-phone-mobile.avif",
    applyHref: "/apply?type=smartphone",
    howHref: "/objective-financing",
    applyLabel: "Apply Now",
    howLabel: "How It Works",
  },
];

// Built-in reviews — used until testimonials are added in the CMS.
const FALLBACK_TESTIMONIALS = [
  {
    quote:
      "The process was so fast — I got my motorcycle within a week of applying. The team was incredibly helpful from start to finish.",
    authorName: "Ahmad Razak",
    descriptor: "Motorcycle Owner · Kuching",
    featured: true,
  },
  {
    quote:
      "Even with my credit history, First Class Credit found a way to help me. Transparent rates, no surprises.",
    authorName: "Siti Nurhaliza",
    descriptor: "Sibu",
    featured: false,
  },
  {
    quote:
      "The online application took less than 5 minutes. Pre-approval came in 24 hours. Professional service from start to finish.",
    authorName: "James Lee",
    descriptor: "Miri",
    featured: false,
  },
];

const homeFAQ = [
  {
    question: "What are the basic eligibility requirements?",
    answer:
      "Malaysian citizen aged 18\u201365 at the point of application with a minimum monthly income of RM1,500.",
  },
  {
    question: "How long does the approval process take?",
    answer:
      "Once we receive your complete documentation (NRIC, latest 3 months\u2019 salary slips, and EPF/bank statements), pre-approval typically takes 24 to 48 hours.",
  },
  {
    question: "What is the maximum financing margin and tenure?",
    answer:
      "You can finance up to 100%* of the motorcycle\u2019s value for a maximum period of 5 years (60 months). Actual margin depends on your profile and the motorcycle.\n\n*T&C Apply",
  },
  {
    question: "What is the profit rate offered?",
    answer:
      "A fixed flat rate of 10.00% per annum (\u2248 0.833% per month), locked in for the full tenure.",
  },
  {
    question: "Can you provide a representative example?",
    answer: (
      <>
        <p>Here is a typical representative example for a hire purchase loan:</p>
        <RepresentativeExample />
      </>
    ),
  },
  {
    question: "Are there any hidden fees?",
    answer: (
      <>
        No. Per the{" "}
        <a
          href="/motorcycle-hp-pds.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="text-[#2C76BB] font-semibold underline underline-offset-2 hover:text-[#253A7D]"
        >
          Product Disclosure Sheet (PDS)
        </a>
        : Stamp Duty RM20 (without guarantor) or RM60 (with guarantor),
        e-Hakmilik Charges RM3, and Postage RM10. All fees are disclosed up
        front.
      </>
    ),
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/",
    locale: "en",
    title: "First Class Credit | Motorcycle Hire Purchase Financing in Malaysia",
    description:
      "Licensed motorcycle Hire Purchase financing in Kuching. Up to 90% margin, tenures up to 60 months, fixed rates with no surprises.",
  });
}

export default async function Home() {
  const [banners, impactGlobal, testimonials, faqMoto, faqPhone] =
    await Promise.all([
      getHeroBanners("en"),
      getHomeImpact("en"),
      getTestimonials("en"),
      getFAQs("en", "home-motorcycle"),
      getFAQs("en", "home-smartphone"),
    ]);

  const slides =
    banners.length > 0
      ? bannersToSlides(banners, "en", {
          apply: "Apply Now",
          how: "How It Works",
        })
      : FALLBACK_SLIDES;

  const impact = mapImpact(impactGlobal);
  const testimonialItems =
    testimonials.length > 0
      ? testimonials
      : FALLBACK_TESTIMONIALS;
  const motorcycleFAQ =
    faqMoto.length > 0 ? faqsToItems(faqMoto) : homeFAQ;
  const smartphoneFAQItems =
    faqPhone.length > 0 ? faqsToItems(faqPhone) : smartphoneHomeFAQ;

  return (
    <>
      {/* ===== HERO (alternating services) ===== */}
      <HomeHero slides={slides} />

      {/* ===== FINANCING SOLUTIONS ===== */}
      <FinancingSolutions />

      {/* ===== OUR IMPACT (motorcycle / smartphone toggle) ===== */}
      <ImpactShowcase impact={impact} />

      {/* ===== WHY FINANCE WITH US ===== */}
      <WhyFinanceWithUs />

      {/* ===== TESTIMONIALS ===== */}
      <HomeTestimonials
        eyebrow="What our customers say"
        items={testimonialItems}
      />

      {/* ===== FAQ ===== */}
      <section className="pt-16 md:pt-24 lg:pt-28 pb-6 md:pb-8 bg-[#f7f4ef]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#2C76BB] mb-4">
                Frequently Asked Questions
              </p>
              <h2 className="text-[28px] md:text-[34px] lg:text-[38px] font-semibold text-[#272A33] leading-[1.15] tracking-[-0.01em]">
                Common Questions, <br />Straight Answers
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <FAQTabs
                  motorcycleItems={motorcycleFAQ}
                  smartphoneItems={smartphoneFAQItems}
                  panelClassName="bg-white rounded-2xl border border-[#eef0f5] px-6 md:px-8"
                />
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 text-center">
                  <Link
                    href="/resources"
                    className="text-[#2C76BB] text-[14px] font-semibold hover:text-[#253A7D] transition-colors duration-300"
                  >
                    See All FAQs
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA — intersects footer ===== */}
      <section className="relative z-10 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl px-7 md:px-12 py-9 md:py-14 translate-y-[18%] md:translate-y-[40%] shadow-[0_24px_60px_-20px_rgba(13,36,97,0.45)]">
              {/* Bike image bg */}
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{
                  backgroundImage: "url('/watch-laptop-and-phone.jpg')",
                }}
                aria-hidden
              />
              {/* Dark blue gradient: solid left -> transparent right */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #0d2461 0%, #0d2461ee 35%, #253A7Dcc 60%, rgba(37,58,125,0.45) 100%)",
                }}
                aria-hidden
              />
              <div className="relative flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
                <div className="flex-1">
                  <h2 className="text-[26px] md:text-[34px] lg:text-[38px] font-semibold text-white leading-[1.15] tracking-[-0.01em]">
                    Ready to Finance Your Next Milestone?
                  </h2>
                  <p className="text-[14px] md:text-[15px] text-white/70 mt-3 max-w-md">
                    Start your application in just 5 minutes.
                  </p>
                </div>
                <a
                  href="/apply"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#EE4720] text-white text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-fit flex-shrink-0"
                >
                  Apply Now
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
