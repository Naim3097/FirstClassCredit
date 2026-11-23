import Image from "next/image";
import { Reveal } from "@/components/ScrollAnimations";
import type { Locale } from "@/lib/locale";

type Reason = { icon: keyof typeof ICONS; title: string; body: string };

const COPY: Record<Locale, { heading: string; reasons: Reason[] }> = {
  en: {
    heading: "Why Finance With Us?",
    reasons: [
      {
        icon: "chart",
        title: "Fixed Flat Interest Rates",
        body: "Lock in a competitive flat rate for your full tenure, with complete upfront transparency and zero hidden fees.",
      },
      {
        icon: "margin",
        title: "High Margin of Financing",
        body: "Get maximum financing for your purchase with flexible repayment tenures tailored to your budget.",
      },
      {
        icon: "bolt",
        title: "Fast 24–48 Hour Pre-Approval",
        body: "Submit your documents and get pre-approved within 24 to 48 hours, with the flexibility to switch models before signing.",
      },
      {
        icon: "shield",
        title: "Fair, Flexible Credit Assessment",
        body: "We look beyond your credit score by evaluating your current financial stability to find an honest financing solution.",
      },
    ],
  },
  ms: {
    heading: "Mengapa Membiayai Bersama Kami?",
    reasons: [
      {
        icon: "chart",
        title: "Kadar Faedah Rata Tetap",
        body: "Kunci kadar rata yang kompetitif untuk sepanjang tempoh pembiayaan anda, dengan ketelusan sepenuhnya dari awal dan tiada caj tersembunyi.",
      },
      {
        icon: "margin",
        title: "Margin Pembiayaan yang Tinggi",
        body: "Dapatkan pembiayaan maksimum untuk pembelian anda dengan tempoh bayaran balik fleksibel yang disesuaikan dengan bajet anda.",
      },
      {
        icon: "bolt",
        title: "Pra-kelulusan Pantas dalam Masa 24–48 Jam",
        body: "Hantar dokumen anda dan dapatkan pra-kelulusan dalam masa 24 hingga 48 jam, dengan fleksibiliti untuk menukar model sebelum menandatangani perjanjian.",
      },
      {
        icon: "shield",
        title: "Penilaian Kredit yang Adil dan Fleksibel",
        body: "Kami melihat lebih daripada skor kredit anda dengan menilai kestabilan kewangan semasa anda untuk mencari penyelesaian pembiayaan yang jujur.",
      },
    ],
  },
};

const ICONS = {
  chart: <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />,
  margin: (
    <>
      <path d="M12 2.5l2.5 2-3 1.5 3 1.5-2.5 2-2.5-2 3-1.5-3-1.5z" />
      <path d="M5 8.5c-1.5 1.8-1.8 4.5-.5 7l7.5 5 7.5-5c1.3-2.5 1-5.2-.5-7" />
      <path d="M9 13l2 2 4-4" />
    </>
  ),
  bolt: <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />,
  shield: <path d="M12 2.5l8 3v6c0 4.5-3.5 8.5-8 10-4.5-1.5-8-5.5-8-10v-6l8-3z" />,
};

/** Homepage "Why Finance With Us?" — four reasons on a navy photo background. */
export default function WhyFinanceWithUs({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section className="relative py-16 md:py-24 lg:py-28 bg-[#0d2461] overflow-hidden">
      <div className="absolute inset-0 pointer-events-none" aria-hidden>
        <Image
          src="/home-hero.jpg"
          alt=""
          fill
          sizes="100vw"
          className="object-cover object-center opacity-50"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(13,36,97,0.65) 0%, rgba(13,36,97,0.55) 50%, rgba(13,36,97,0.75) 100%)",
          }}
        />
      </div>
      <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
        <Reveal className="text-center mb-10 md:mb-14">
          <h2 className="text-[28px] md:text-[34px] lg:text-[38px] font-semibold text-white leading-[1.15] tracking-[-0.01em]">
            {t.heading}
          </h2>
        </Reveal>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
          {t.reasons.map((r, i) => (
            <Reveal
              key={r.icon}
              delay={0.06 * i}
              className="bg-white rounded-2xl p-6 sm:p-7 md:p-9 border border-[#eef0f5] flex gap-4 sm:gap-5"
            >
              <div className="w-12 h-12 rounded-full bg-[#E8F1FB] flex items-center justify-center flex-shrink-0">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {ICONS[r.icon]}
                </svg>
              </div>
              <div>
                <h3 className="text-[19px] md:text-[20px] font-semibold text-[#272A33] leading-snug mb-3">
                  {r.title}
                </h3>
                <p className="text-[14px] text-[var(--text-secondary)] leading-relaxed">
                  {r.body}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
