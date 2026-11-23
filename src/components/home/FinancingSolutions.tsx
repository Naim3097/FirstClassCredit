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
    button: "bg-[#47A7DD] hover:bg-[#2C76BB]",
  },
  smartphone: {
    title: "text-[#F18F33]",
    icon: "text-[#F18F33]",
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

/** Homepage "Our Hire Purchase Financing Solutions" — intro + one card per product. */
export default function FinancingSolutions({ locale = "en" }: { locale?: Locale }) {
  const t = COPY[locale];
  return (
    <section className="py-16 md:py-24 bg-[#253A7D]">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          <Reveal className="lg:col-span-4">
            <h2 className="text-[28px] md:text-[34px] lg:text-[36px] font-bold leading-[1.15] text-white tracking-[-0.01em] mb-5">
              {t.heading}
            </h2>
            <p className="text-[15px] md:text-[16px] text-white/85 leading-relaxed max-w-md">
              {t.intro}
            </p>
          </Reveal>

          <div className="lg:col-span-8 grid grid-cols-1 sm:grid-cols-2 gap-5 md:gap-6">
            {t.cards.map((card, i) => {
              const theme = THEME[card.key];
              return (
                <Reveal
                  key={card.key}
                  delay={0.08 * (i + 1)}
                  className="bg-white rounded-2xl overflow-hidden flex flex-col shadow-[0_24px_60px_-30px_rgba(0,0,0,0.55)]"
                >
                  <div className="relative aspect-[16/9] bg-[#f4f6fb]">
                    <Image
                      src={card.image}
                      alt={card.imageAlt}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 400px"
                      className="object-cover object-center"
                    />
                  </div>
                  <div className="p-5 md:p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-3 mb-3">
                      <div
                        className={`w-10 h-10 rounded-full bg-[#F4F6FB] border border-[#e2e6ef] flex items-center justify-center flex-shrink-0 ${theme.icon}`}
                      >
                        <CardIcon kind={card.key} />
                      </div>
                      {/* "!" beats the global h3 size in globals.css */}
                      <h3 className={`text-[16px]! md:text-[17px]! font-bold! leading-snug! ${theme.title}`}>
                        {card.title}
                      </h3>
                    </div>
                    <p className="text-[14px] text-[#272A33]/80 leading-relaxed mb-5 flex-1">
                      {card.body}
                    </p>
                    <Link
                      href={localizeHref(card.href, locale)}
                      className={`inline-flex w-fit items-center justify-center px-5 py-2 rounded-full text-white text-[13.5px] font-semibold transition-colors duration-300 ${theme.button}`}
                    >
                      {t.button}
                    </Link>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
