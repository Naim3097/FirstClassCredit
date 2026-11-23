import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ScrollAnimations";
import { localizeHref, type Locale } from "@/lib/locale";

type Card = {
  key: "motorcycle" | "smartphone";
  title: string;
  body: string;
  href: string;
  image: string;
  imageAlt: string;
};

const COPY: Record<
  Locale,
  { heading: string; intro: string; button: string; cards: Card[] }
> = {
  en: {
    heading: "Our Hire Purchase Financing Solutions",
    intro:
      "We provide two simple, flexible hire purchase (HP) financing solutions tailored to your needs: motorcycle financing and smartphone financing.",
    button: "Learn More",
    cards: [
      {
        key: "motorcycle",
        title: "First Class Motorcycle HP Financing",
        body: "Finance your new motorcycle with hassle-free approvals and flexible repayment plans of up to 60 months.",
        href: "/financing-hp",
        image: "/customer-admiring-motorcycle.avif",
        imageAlt: "Customer admiring a new motorcycle in a showroom",
      },
      {
        key: "smartphone",
        title: "First Class Smartphone HP Financing",
        body: "Upgrade to the latest flagship smartphone without heavy upfront costs. Enjoy transparent, flexible payment plans to keep you connected.",
        href: "/objective-financing",
        image: "/woman-shopping-for-smartphone.avif",
        imageAlt: "Woman trying out a new smartphone in a store",
      },
    ],
  },
  ms: {
    heading: "Penyelesaian Pembiayaan Sewa Beli Kami",
    intro:
      "Kami menyediakan dua penyelesaian pembiayaan sewa beli (HP) yang mudah dan fleksibel, disesuaikan dengan keperluan anda: pembiayaan motosikal dan pembiayaan telefon pintar.",
    button: "Ketahui Lebih Lanjut",
    cards: [
      {
        key: "motorcycle",
        title: "Pembiayaan Sewa Beli Motosikal First Class",
        body: "Biayai motosikal baharu anda dengan kelulusan tanpa kerumitan dan pelan bayaran balik fleksibel sehingga 60 bulan.",
        href: "/financing-hp",
        image: "/customer-admiring-motorcycle.avif",
        imageAlt: "Pelanggan melihat motosikal baharu di bilik pameran",
      },
      {
        key: "smartphone",
        title: "Pembiayaan Sewa Beli Telefon Pintar First Class",
        body: "Naik taraf kepada telefon pintar flagship terkini tanpa kos pendahuluan yang tinggi. Nikmati pelan bayaran yang telus dan fleksibel untuk memastikan anda sentiasa terhubung.",
        href: "/objective-financing",
        image: "/woman-shopping-for-smartphone.avif",
        imageAlt: "Wanita mencuba telefon pintar baharu di kedai",
      },
    ],
  },
};

// Motorcycle cards are sky blue, smartphone cards orange (client mockup).
const THEME = {
  motorcycle: {
    title: "text-[#253A7D]",
    icon: "text-[#47A7DD]",
    /** Desktop: icon chip tinted in the product colour. */
    chip: "lg:bg-[#47A7DD]/12",
    button: "bg-[#47A7DD] hover:bg-[#2C76BB]",
  },
  smartphone: {
    title: "text-[#F18F33]",
    icon: "text-[#F18F33]",
    chip: "lg:bg-[#F18F33]/12",
    button: "bg-[#F18F33] hover:bg-[#EE4720]",
  },
} as const;

function CardIcon({ kind }: { kind: Card["key"] }) {
  return kind === "motorcycle" ? (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <circle cx="5.5" cy="17" r="2.5" />
      <circle cx="18.5" cy="17" r="2.5" />
      <path d="M8 17h7" />
      <path d="M14 17l-2-6h-2l-3 4h7" />
      <path d="M16 11l2-3h2" />
      <path d="M12 11h4" />
    </svg>
  ) : (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <line x1="10.5" y1="18.5" x2="13.5" y2="18.5" />
    </svg>
  );
}

/**
 * Homepage "Our Hire Purchase Financing Solutions".
 *
 * Phones & tablets: the header stacked above white image cards (one per row
 * on phones, two side by side on tablets).
 *
 * Desktop (lg+): a centred header — like "Why Finance With Us?" further down
 * the page — over two equal product showcases: a large rounded photo with a
 * white panel lifted over its lower edge, echoing the floating card in the
 * "Our Impact" section.
 */
export default function FinancingSolutions({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section className="relative py-16 md:py-20 lg:py-28 bg-[#253A7D] overflow-hidden">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(ellipse at 85% 0%, rgba(71,167,221,0.18) 0%, transparent 55%)",
        }}
        aria-hidden
      />
      <div className="relative max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
        <Reveal className="grid grid-cols-1 gap-4 md:gap-5 mb-9 md:mb-12 lg:mb-14 lg:max-w-[720px] lg:mx-auto lg:text-center">
          <h2 className="font-bold text-white">{t.heading}</h2>
          <p className="text-[15px] md:text-[16px] text-white/80 leading-relaxed max-w-[560px] lg:max-w-[620px] lg:mx-auto">
            {t.intro}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 lg:gap-8">
          {t.cards.map((card, i) => {
            const theme = THEME[card.key];
            return (
              <Reveal
                key={card.key}
                delay={0.08 * (i + 1)}
                className="group bg-white rounded-2xl overflow-hidden flex flex-col shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)] lg:bg-transparent lg:shadow-none lg:overflow-visible"
              >
                <div className="relative aspect-[16/10] md:aspect-[16/9] overflow-hidden bg-[#f4f6fb] lg:rounded-2xl lg:shadow-[0_30px_60px_-28px_rgba(0,0,0,0.65)]">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 568px"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-[1.03]"
                  />
                  {/* Desktop: deepen the lower edge so the lifted panel reads */}
                  <div
                    className="absolute inset-x-0 bottom-0 h-2/5 hidden lg:block bg-gradient-to-t from-[#0d2461]/45 to-transparent"
                    aria-hidden
                  />
                </div>
                <div className="p-6 md:p-7 flex flex-col flex-1 lg:relative lg:z-10 lg:-mt-20 lg:mx-5 xl:mx-6 lg:p-7 xl:p-8 lg:bg-white lg:rounded-2xl lg:shadow-[0_24px_50px_-22px_rgba(13,36,97,0.55)] lg:transition-transform lg:duration-300 lg:group-hover:-translate-y-1">
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div
                      className={`w-11 h-11 lg:w-12 lg:h-12 rounded-full bg-[#F4F6FB] border border-[#e2e6ef] lg:border-transparent flex items-center justify-center flex-shrink-0 ${theme.icon} ${theme.chip}`}
                    >
                      <CardIcon kind={card.key} />
                    </div>
                    {/* "!" beats the global h3 size in globals.css */}
                    <h3 className={`text-[18px]! md:text-[19px]! lg:text-[20px]! font-bold! leading-snug! ${theme.title}`}>
                      {card.title}
                    </h3>
                  </div>
                  <p className="text-[14.5px] md:text-[15px] text-[#272A33]/80 leading-relaxed mb-6 flex-1 max-w-[440px]">
                    {card.body}
                  </p>
                  <Link
                    href={localizeHref(card.href, locale)}
                    className={`inline-flex w-fit items-center gap-2 px-6 py-2.5 rounded-full text-white text-[14px] font-semibold transition-colors duration-300 ${theme.button}`}
                  >
                    {t.button}
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                      <path d="M5 12h14M13 6l6 6-6 6" />
                    </svg>
                  </Link>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
