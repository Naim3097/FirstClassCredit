import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import FAQTabs from "@/components/FAQTabs";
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
import { motorcycleHomeFAQms, smartphoneHomeFAQms } from "@/data/homeFAQ.bm";
import { Reveal } from "@/components/ScrollAnimations";

// Built-in reviews — used until testimonials are added in the CMS.
const FALLBACK_TESTIMONIALS = [
  {
    quote:
      "Prosesnya sangat pantas — saya dapat motosikal saya dalam masa seminggu selepas memohon. Pasukan mereka amat membantu dari mula hingga akhir.",
    authorName: "Ahmad Razak",
    descriptor: "Pemilik Motosikal · Kuching",
    featured: true,
  },
  {
    quote:
      "Walaupun dengan sejarah kredit saya, First Class Credit tetap mencari jalan untuk membantu saya. Kadar yang telus, tiada kejutan.",
    authorName: "Siti Nurhaliza",
    descriptor: "Sibu",
    featured: false,
  },
  {
    quote:
      "Permohonan dalam talian mengambil masa kurang daripada 5 minit. Pra-kelulusan diterima dalam masa 24 jam. Perkhidmatan profesional dari mula hingga akhir.",
    authorName: "James Lee",
    descriptor: "Miri",
    featured: false,
  },
];

// Built-in slides — used until hero banners are added in the CMS.
const FALLBACK_SLIDES: HeroSlide[] = [
  {
    key: "motorcycle",
    eyebrow: "Pembiayaan Sewa Beli Motosikal First Class",
    title: "Pembiayaan Motosikal\nKadar Tetap yang Mudah",
    body: "Biayai sehingga 100%* harga motosikal anda dengan kadar faedah tetap, tempoh sehingga 60 bulan, dan tanpa sebarang kejutan.",
    disclaimer: "*Tertakluk kepada terma & syarat",
    bg: "/home-banner-motorcycle.avif",
    bgMobile: "/home-banner-motorcycle-mobile.avif",
    applyHref: "/ms/apply",
    howHref: "/ms/financing-hp",
    applyLabel: "Mohon Sekarang",
    howLabel: "Cara Ia Berfungsi",
  },
  {
    key: "smartphone",
    eyebrow: "Pembiayaan Sewa Beli Telefon Pintar First Class",
    title: "Pembiayaan Bijak untuk\nTelefon Pintar Baharu Anda",
    body: "Naik taraf telefon pintar anda dengan mudah melalui pelan bayaran yang tanpa kerumitan dan mudah diakses daripada First Class Credit, di Kuching dan sekitarnya.",
    bg: "/home-banner-phone.avif",
    bgMobile: "/home-banner-phone-mobile.avif",
    applyHref: "/ms/apply?type=smartphone",
    howHref: "/ms/objective-financing",
    applyLabel: "Mohon Sekarang",
    howLabel: "Cara Ia Berfungsi",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/",
    locale: "ms",
    title: "First Class Credit | Pembiayaan Sewa Beli Motosikal di Malaysia",
    description:
      "Pembiayaan Hire Purchase motosikal berlesen di Kuching. Margin sehingga 90%, tempoh sehingga 60 bulan, kadar tetap tanpa kejutan.",
  });
}

export default async function HomeMs() {
  const [banners, impactGlobal, testimonials, faqMoto, faqPhone] =
    await Promise.all([
      getHeroBanners("ms"),
      getHomeImpact("ms"),
      getTestimonials("ms"),
      getFAQs("ms", "home-motorcycle"),
      getFAQs("ms", "home-smartphone"),
    ]);

  const slides =
    banners.length > 0
      ? bannersToSlides(banners, "ms", {
          apply: "Mohon Sekarang",
          how: "Cara Ia Berfungsi",
        })
      : FALLBACK_SLIDES;

  const impact = mapImpact(impactGlobal);
  const testimonialItems =
    testimonials.length > 0 ? testimonials : FALLBACK_TESTIMONIALS;
  const motorcycleFAQ =
    faqMoto.length > 0 ? faqsToItems(faqMoto) : motorcycleHomeFAQms;
  const smartphoneFAQItems =
    faqPhone.length > 0 ? faqsToItems(faqPhone) : smartphoneHomeFAQms;

  return (
    <>
      {/* ===== HERO ===== */}
      <HomeHero slides={slides} />

      {/* ===== FINANCING SOLUTIONS ===== */}
      <FinancingSolutions locale="ms" />

      {/* ===== OUR IMPACT ===== */}
      <ImpactShowcase locale="ms" impact={impact} />

      {/* ===== WHY FINANCE WITH US ===== */}
      <WhyFinanceWithUs locale="ms" />

      {/* ===== TESTIMONIALS ===== */}
      <HomeTestimonials
        eyebrow="Apa kata pelanggan kami"
        items={testimonialItems}
      />

      {/* ===== FAQ ===== */}
      <section className="pt-16 md:pt-24 lg:pt-28 pb-6 md:pb-8 bg-[#f7f4ef]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
            <Reveal className="lg:col-span-4">
              <p className="text-[11px] font-semibold uppercase tracking-[2.5px] text-[#2C76BB] mb-4">
                Soalan Lazim
              </p>
              <h2 className="text-[28px] md:text-[34px] lg:text-[38px] font-semibold text-[#272A33] leading-[1.15] tracking-[-0.01em]">
                Soalan Lazim, <br />Jawapan Jelas
              </h2>
            </Reveal>
            <div className="lg:col-span-8">
              <Reveal delay={0.1}>
                <FAQTabs
                  motorcycleItems={motorcycleFAQ}
                  smartphoneItems={smartphoneFAQItems}
                  locale="ms"
                  panelClassName="bg-white rounded-2xl border border-[#eef0f5] px-6 md:px-8"
                />
              </Reveal>
              <Reveal delay={0.15}>
                <div className="mt-8 text-center">
                  <Link
                    href="/ms/resources"
                    className="text-[#2C76BB] text-[14px] font-semibold hover:text-[#253A7D] transition-colors duration-300"
                  >
                    Lihat Semua Soalan Lazim
                  </Link>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* ===== CTA ===== */}
      <section className="relative z-10 bg-[var(--bg-primary)]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <Reveal>
            <div className="relative overflow-hidden rounded-2xl px-7 md:px-12 py-9 md:py-14 translate-y-[18%] md:translate-y-[40%] shadow-[0_24px_60px_-20px_rgba(13,36,97,0.45)]">
              <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: "url('/watch-laptop-and-phone.jpg')" }}
                aria-hidden
              />
              <div
                className="absolute inset-0"
                style={{ background: "linear-gradient(90deg, #0d2461 0%, #0d2461ee 35%, #253A7Dcc 60%, rgba(37,58,125,0.45) 100%)" }}
                aria-hidden
              />
              <div className="relative flex flex-col md:flex-row md:items-center gap-8 md:gap-10">
                <div className="flex-1">
                  <h2 className="text-[26px] md:text-[34px] lg:text-[38px] font-semibold text-white leading-[1.15] tracking-[-0.01em]">
                    Bersedia untuk Membiayai Pencapaian Anda yang Seterusnya?
                  </h2>
                  <p className="text-[14px] md:text-[15px] text-white/70 mt-3 max-w-md">
                    Mulakan permohonan anda dalam masa 5 minit sahaja.
                  </p>
                </div>
                <a
                  href="/ms/apply"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center px-8 py-4 bg-[#EE4720] text-white text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-fit flex-shrink-0"
                >
                  Mohon Sekarang
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
