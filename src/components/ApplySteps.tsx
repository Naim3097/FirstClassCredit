import { Reveal, StaggerChildren } from "@/components/ScrollAnimations";

export type ApplyStep = {
  title: string;
  desc: string;
  icon: "form" | "whatsapp" | "key" | "phoneCheck";
};

const ICONS: Record<ApplyStep["icon"], React.ReactNode> = {
  // Laptop / online form
  form: (
    <>
      <rect x="2" y="4" width="20" height="13" rx="2" />
      <line x1="2" y1="20" x2="22" y2="20" />
    </>
  ),
  // Chat bubble with a tick (pre-approval over WhatsApp)
  whatsapp: (
    <>
      <path d="M20.5 11.5a8.5 8.5 0 0 1-12.4 7.6L3.5 20.5l1.4-4.4A8.5 8.5 0 1 1 20.5 11.5z" />
      <path d="M8.5 11.5l2.3 2.3 4.7-4.7" />
    </>
  ),
  // Key (sign & ride)
  key: (
    <>
      <circle cx="8" cy="15" r="4" />
      <path d="M11 12l9-9 2 2-2 2 1 1-2 2-1-1-3 3" />
    </>
  ),
  // Phone with a tick (sign & collect)
  phoneCheck: (
    <>
      <rect x="6" y="2.5" width="12" height="19" rx="2.5" />
      <path d="M9.5 6.5l1.8 1.8 3.2-3.2" />
    </>
  ),
};

/**
 * "How to apply" steps on the product pages: numbered icons joined by a
 * dashed line, then a single Apply button.
 */
export default function ApplySteps({
  heading,
  steps,
  ctaLabel,
  ctaHref,
}: {
  heading: string;
  steps: ApplyStep[];
  ctaLabel: string;
  ctaHref: string;
}) {
  const inset = `${50 / steps.length}%`;
  return (
    <section className="py-14 md:py-20 bg-white">
      <div className="max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16">
        <Reveal className="text-center mb-10 md:mb-12">
          <h2 className="text-[26px] md:text-[32px] lg:text-[36px] font-bold text-[#272A33] leading-[1.15] tracking-tight max-w-[760px] mx-auto">
            {heading}
          </h2>
        </Reveal>

        <StaggerChildren
          className={`grid grid-cols-1 gap-10 md:gap-8 lg:gap-6 relative max-w-[1000px] mx-auto ${
            steps.length === 3 ? "md:grid-cols-3" : "sm:grid-cols-2 lg:grid-cols-4"
          }`}
        >
          {/* Connecting dotted line — vertically centred on the icon circles */}
          <div
            className="hidden md:block absolute border-t-2 border-dashed border-[#B8D4EF] z-0"
            style={{ top: "76px", left: inset, right: inset }}
            aria-hidden
          />
          {steps.map((s, i) => (
            <div key={s.title} className="relative z-10 text-center px-2">
              {/* Number badge */}
              <div className="w-7 h-7 mx-auto rounded-full bg-white border-2 border-[#2C76BB] flex items-center justify-center text-[#2C76BB] text-[12px] font-bold mb-3">
                {i + 1}
              </div>
              {/* Icon — blue gradient circle */}
              <div
                className="w-16 h-16 md:w-[72px] md:h-[72px] mx-auto rounded-full flex items-center justify-center mb-5 shadow-md"
                style={{ background: "linear-gradient(135deg, #47A7DD 0%, #2C76BB 45%, #0d2461 100%)" }}
              >
                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                  {ICONS[s.icon]}
                </svg>
              </div>
              <h4 className="text-[15px] md:text-[16px] font-semibold text-[#272A33] mb-2.5">
                {s.title}
              </h4>
              <p className="text-[13px] md:text-[13.5px] text-[var(--text-secondary)] leading-relaxed max-w-[260px] mx-auto">
                {s.desc}
              </p>
            </div>
          ))}
        </StaggerChildren>

        <Reveal delay={0.2}>
          <div className="mt-10 md:mt-12 flex justify-center">
            <a
              href={ctaHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-7 md:px-8 py-3.5 md:py-4 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33]"
            >
              {ctaLabel}
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
