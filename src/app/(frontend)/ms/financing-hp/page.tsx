import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/seo";
import Link from "next/link";
import LoanCalculator from "@/components/LoanCalculator";
import FAQAccordion from "@/components/FAQAccordion";
import RepresentativeExample from "@/components/RepresentativeExample";
import EligibilitySection from "@/components/EligibilitySection";
import { mapEligibilityRows } from "@/components/eligibilityData";
import { faqsToItems } from "@/components/faqItems";
import { getEligibility, getSiteSettings, getFAQs } from "@/lib/content";
import { pdsHref } from "@/lib/pds";
import { Reveal, StaggerChildren } from "@/components/ScrollAnimations";
import PageBanner from "@/components/PageBanner";
import ApplySteps from "@/components/ApplySteps";

const FALLBACK_ELIGIBILITY = [
  { icon: "person", label: "Warganegara", value: "Warganegara Malaysia" },
  { icon: "calendar", label: "Umur", value: "18 hingga 65 tahun (pada akhir tempoh pembiayaan)" },
  { icon: "income", label: "Pendapatan Minimum", value: "Gaji bulanan asas RM1,500" },
  {
    icon: "document",
    label: "Dokumen",
    value:
      "Salinan NRIC, slip gaji 3 bulan terkini, penyata KWSP terkini atau penyata bank 3 bulan terkini",
  },
];

const hpFAQ = [
  {
    question: "Apakah itu perjanjian Sewa Beli (HP)?",
    answer:
      "Ia merupakan kontrak di mana anda “menyewa” motosikal daripada Pemilik (First Class Credit Sdn. Bhd.) dan hak milik berpindah kepada anda setelah pembiayaan diselesaikan sepenuhnya. Anda hanya menjadi pemilik sah selepas ansuran terakhir dijelaskan.",
  },
  {
    question:
      "Adakah Pembiayaan Sewa Beli Motosikal First Class tertakluk di bawah Akta Sewa Beli 1967?",
    answer:
      "Ya. Semua pembiayaan motosikal kami tertakluk di bawah Akta Sewa Beli 1967, yang melindungi anda sebagai Penyewa.",
  },
  {
    question: "Apakah jumlah maksimum yang boleh dibiayai?",
    answer:
      "Anda boleh membiayai sehingga 100%* daripada nilai motosikal. Margin sebenar bergantung pada profil anda dan motosikal tersebut.\n\n*Tertakluk kepada terma & syarat",
  },
  {
    question: "Apakah kadar keuntungan yang ditawarkan?",
    answer:
      "Kadar rata tetap 10.00% setahun (≈ 0.833% sebulan). Kadar ini dikunci untuk sepanjang tempoh pembiayaan.",
  },
  {
    question: "Apakah tempoh pinjaman minimum dan maksimum?",
    answer: "Minimum 1 tahun (12 bulan) dan maksimum 5 tahun (60 bulan).",
  },
  {
    question: "Boleh berikan contoh perwakilan?",
    answer: (
      <>
        <p>Berikut ialah contoh perwakilan biasa untuk pinjaman sewa beli:</p>
        <RepresentativeExample
          title="Contoh Pinjaman Perwakilan"
          rows={[
            { label: "Jumlah pinjaman", value: "RM10,000" },
            { label: "Kadar faedah", value: "10% setahun (kadar rata)" },
            { label: "Tempoh", value: "48 bulan" },
          ]}
          monthlyLabel="Ansuran bulanan"
          monthly="RM294"
          finalLabel="Ansuran akhir"
          final="RM278"
          note="*Kedua-dua ansuran termasuk yuran transaksi."
        />
      </>
    ),
  },
  {
    question: "Apakah yuran dan caj yang perlu saya bayar?",
    answer:
      "Menurut PDS: Duti Setem RM20 (tanpa penjamin) atau RM60 (dengan penjamin), Caj e-Hakmilik RM3, dan Pos RM10. Semua yuran didedahkan dengan jelas di awal — tiada caj tersembunyi.",
  },
  {
    question: "Adakah saya memerlukan insurance / Takaful?",
    answer:
      "Ya. Perlindungan insurance / Takaful komprehensif adalah wajib di bawah Akta Sewa Beli 1967 sehingga kemudahan HP diselesaikan sepenuhnya.",
  },
  {
    question: "Bagaimana jika saya terlepas bayaran?",
    answer:
      "Penalti bayaran lewat sebanyak 8% setahun atas jumlah tertunggak akan dikenakan, dikira secara harian. Hubungi kami lebih awal jika anda menghadapi kesukaran supaya kami dapat mencari penyelesaian yang sesuai.",
  },
  {
    question: "Bolehkah saya menyelesaikan pinjaman lebih awal?",
    answer:
      "Ya. Anda akan menerima rebat berkanun menurut Akta Sewa Beli 1967, dikira seperti berikut: Rebat = [RP × (RP + 1)] / [OP × (OP + 1)] × Jumlah Caj Tempoh, di mana RP = Baki Tempoh (bulan) dan OP = Tempoh Asal (bulan).",
  },
  {
    question: "Berapa lama proses kelulusan mengambil masa?",
    answer:
      "Setelah kami menerima dokumen lengkap anda (NRIC, slip gaji 3 bulan terkini, dan penyata KWSP/bank), pra-kelulusan biasanya mengambil masa 24 hingga 48 jam.",
  },
];

export async function generateMetadata(): Promise<Metadata> {
  return buildPageMetadata({
    path: "/financing-hp",
    locale: "ms",
    title: "Pembiayaan Sewa Beli Motosikal | First Class Credit",
    description:
      "Pembiayaan Sewa Beli yang pantas, fleksibel dan telus untuk motosikal baharu dan terpakai - margin sehingga 90% dan tempoh sehingga 5 tahun.",
  });
}

export default async function FinancingHPMs() {
  const [elig, settings, faqs] = await Promise.all([
    getEligibility("ms"),
    getSiteSettings("ms"),
    getFAQs("ms", "motorcycle-page"),
  ]);
  const eligGroup = elig?.motorcycle;
  const eligRows = eligGroup?.rows?.length
    ? mapEligibilityRows(eligGroup)
    : FALLBACK_ELIGIBILITY;
  const faqItems = faqs.length > 0 ? faqsToItems(faqs) : hpFAQ;
  const motorcyclePds = pdsHref(settings, "motorcycle");

  return (
    <>
      {/* ===== VF-S01 HERO ===== */}
      <PageBanner
        eyebrow="Pembiayaan Sewa Beli Motosikal First Class"
        title={
          <>
            Membiayai Motosikal<br className="hidden sm:block" /> Baharu Anda, Dipermudahkan
          </>
        }
        body="Pembiayaan Sewa Beli yang pantas, fleksibel dan telus untuk motosikal baharu dan terpakai — margin sehingga 100%* dan tempoh sehingga 5 tahun, tertakluk sepenuhnya di bawah Akta Sewa Beli 1967."
        disclaimer="*Tertakluk kepada terma & syarat"
        image="/moped-bike-2.jpg"
        mobileImage="/moped-mobile-view.jpg"
        mobilePosition="center 72%"
      >
        <a
          href="/ms/apply"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center px-6 md:px-7 py-3 md:py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33]"
        >
          Mohon Sekarang
        </a>
      </PageBanner>

      {/* ===== VF-S02 WHY US ===== */}
      <section className="py-14 md:py-20 bg-white">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 md:gap-12 lg:gap-14 items-start">
            {/* Heading column */}
            <Reveal className="lg:col-span-3">
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-[#272A33] leading-[1.15] tracking-tight mb-5">
                Mengapa Pilih<br /> First Class Credit?
              </h2>
              <div className="w-12 h-[3px] bg-[#2C76BB] rounded-full" />
            </Reveal>

            {/* Cards */}
            <StaggerChildren className="lg:col-span-9 grid grid-cols-2 lg:grid-cols-4 gap-8 md:gap-6 lg:gap-8">
              {[
                {
                  title: "Kadar Tetap Kompetitif",
                  desc: "Kadar rata tetap yang dikunci supaya anda boleh merancang aliran tunai bulanan dengan yakin.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M4 20V12M10 20V4M16 20v-6M22 20H2" />
                    </svg>
                  ),
                },
                {
                  title: "Margin Tinggi",
                  desc: "Biayai sehingga 100%* daripada nilai motosikal anda — baharu atau terpakai.",
                  note: "*Tertakluk kepada terma & syarat",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <line x1="6" y1="18" x2="18" y2="6" />
                      <circle cx="7.5" cy="7.5" r="2" />
                      <circle cx="16.5" cy="16.5" r="2" />
                    </svg>
                  ),
                },
                {
                  title: "Kelulusan Pantas",
                  desc: "Status pra-kelulusan dalam masa 24–48 jam selepas dokumen dihantar.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" />
                    </svg>
                  ),
                },
                {
                  title: "Pembaharuan Tanpa Kerumitan",
                  desc: "Perkhidmatan pembaharuan road tax dan insurance / Takaful yang bersepadu.",
                  icon: (
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#2C76BB" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M12 2L4 6v6c0 5 3.5 9 8 10 4.5-1 8-5 8-10V6l-8-4z" />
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
                  {"note" in c && c.note && (
                    <p className="mt-2 text-[11.5px] text-[var(--text-secondary)] opacity-80">{c.note}</p>
                  )}
                </div>
              ))}
            </StaggerChildren>
          </div>
        </div>
      </section>

      {/* ===== KELAYAKAN & DOKUMEN (CMS) ===== */}
      <EligibilitySection
        eyebrow={eligGroup?.eyebrow || "Sebelum Anda Memohon"}
        heading={eligGroup?.heading || "Kelayakan &\nDokumen"}
        intro={
          eligGroup?.intro ||
          "Pastikan anda memenuhi syarat di bawah sebelum memulakan permohonan anda."
        }
        checkLabel="Semak Kelayakan Anda"
        checkHref="/ms/apply"
        pdsLabel="Lihat Product Disclosure Sheet (PDS)"
        pdsHref={motorcyclePds}
        rows={eligRows}
      />

      {/* ===== VF-S04 LOAN CALCULATOR ===== */}
      <section
        className="py-14 md:py-20 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #0d2461 0%, #1a3a7c 40%, #2C76BB 100%)" }}
      >
        {/* Subtle radial glow */}
        <div className="absolute inset-0 pointer-events-none" aria-hidden style={{ background: "radial-gradient(ellipse at 20% 50%, rgba(71,167,221,0.18) 0%, transparent 65%)" }} />
        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal className="lg:col-span-4">
              <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[2.5px] text-[#47A7DD] mb-3 md:mb-4">
                Rancang bajet anda
              </p>
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-white leading-[1.15] tracking-tight mb-4 md:mb-5">
                Lihat Bagaimana Ia<br /> Sesuai dengan Anda
              </h2>
              <p className="text-[14px] md:text-[15px] text-white/65 leading-relaxed max-w-md mb-5 md:mb-6">
                Gunakan kalkulator kami untuk menganggarkan ansuran bulanan
                anda. Laraskan jumlah dibiayai dan tempoh untuk mencari pelan
                bayaran balik yang sesuai untuk anda.
              </p>
              <p className="text-[12px] md:text-[13px] text-white/40 italic">
                *Berdasarkan kadar tetap 10.00% setahun (rata).
              </p>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-8">
              <LoanCalculator locale="ms" pdsHref={motorcyclePds} />
            </Reveal>
          </div>
        </div>
      </section>

      {/* ===== VF-S05 HOW TO APPLY ===== */}
      <ApplySteps
        heading="Cara Memohon Pembiayaan Motosikal dalam 3 Langkah Mudah"
        steps={[
          {
            title: "Mohon dalam Talian dalam Masa 5 Minit",
            desc: "Klik “Mohon Sekarang” untuk mengisi borang ringkas dengan butiran motosikal dan peribadi anda.",
            icon: "form",
          },
          {
            title: "Dapatkan Pra-kelulusan melalui WhatsApp",
            desc: "Pasukan kami akan menyemak permohonan anda dan menghubungi anda melalui WhatsApp dalam masa 24–48 jam. Masih memilih motosikal? Anda boleh menukar model sebelum menandatangani perjanjian.",
            icon: "whatsapp",
          },
          {
            title: "Tandatangan & Tunggang",
            desc: "Tandatangani perjanjian anda, bayar downpayment, dan ambil motosikal anda.",
            icon: "key",
          },
        ]}
        ctaLabel="Mohon Sekarang"
        ctaHref="/ms/apply"
      />

      {/* ===== VF-S06 FAQ ===== */}
      <section className="py-14 md:py-20 bg-[#f7f4ef]">
        <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            <Reveal className="lg:col-span-4">
              <h2 className="text-[26px] md:text-[32px] lg:text-[34px] font-bold text-[#272A33] leading-[1.15] tracking-tight mb-5">
                Soalan Lazim
              </h2>
              <div className="w-12 h-[3px] bg-[#2C76BB] rounded-full mb-6" />
              <Link
                href="/ms/resources"
                className="inline-flex items-center gap-1.5 text-[#2C76BB] text-[14px] font-semibold hover:text-[#253A7D] transition-colors"
              >
                Lihat Semua Soalan Lazim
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

      {/* ===== VF-S07 CTA ===== */}
      <section className="relative overflow-hidden py-9 md:py-11" style={{ background: "linear-gradient(135deg, #0d2461 0%, #1a3a7c 40%, #2C76BB 100%)" }}>

        <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div className="flex items-center gap-4 md:gap-5">
                <div className="hidden md:flex w-12 h-12 md:w-14 md:h-14 rounded-full border-2 border-white/30 items-center justify-center flex-shrink-0">
                  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                    <polyline points="14 2 14 8 20 8" />
                    <line x1="9" y1="13" x2="15" y2="13" />
                    <line x1="9" y1="17" x2="13" y2="17" />
                  </svg>
                </div>
                <div>
                  <h2 className="text-[20px] md:text-[24px] lg:text-[26px] font-semibold text-white leading-snug tracking-tight">
                    Berminat untuk Memohon?
                  </h2>
                  <p className="text-[13px] md:text-[14px] text-white/65 mt-1">
                    Mulakan permohonan anda dalam masa 5 minit sahaja.
                  </p>
                </div>
              </div>
              <a
                href="/ms/apply"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center px-7 py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-fit"
              >
                Mohon Sekarang
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
