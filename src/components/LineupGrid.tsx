import Image from "next/image";
import { Reveal, StaggerChildren } from "@/components/ScrollAnimations";

export interface LineupItem {
  name: string;
  desc: string;
  img: string;
  href: string;
}

/**
 * Desktop column count for a given number of cards. Keeps rows balanced so a
 * lineup edited in the CMS never leaves a lonely orphan card in the last row.
 */
function desktopColumns(count: number): 1 | 2 | 3 | 4 {
  if (count <= 3) return (count || 1) as 1 | 2 | 3;
  if (count === 4) return 4;
  if (count === 5 || count === 6) return 3; // 3+2 / 3+3 reads better than 4+1
  return 4;
}

// Full literal class strings so Tailwind picks them up at build time.
const LG_WIDTH: Record<number, string> = {
  1: "lg:w-full",
  2: "lg:w-[calc(50%-0.75rem)]",
  3: "lg:w-[calc(33.333%-1rem)]",
  4: "lg:w-[calc(25%-1.125rem)]",
};

export function LineupGrid({
  items,
  ctaLabel,
  eyebrow,
  heading,
  intro,
}: {
  items: LineupItem[];
  ctaLabel: string;
  /** Section header copy — comes from the Smartphone Lineup Section global. */
  eyebrow?: string;
  heading: string;
  intro?: string;
}) {
  const cols = desktopColumns(items.length);
  const headingLines = heading.split("\n");
  const single = items.length === 1;
  // Phones: one horizontal card per row (picture left, details right) so names
  // and descriptions stay readable. From sm: vertical cards, 2 per row, then
  // the balanced desktop columns.
  const cardWidth = single
    ? "w-full max-w-[420px] lg:max-w-[420px]"
    : `w-full sm:w-[calc(50%-0.625rem)] md:w-[calc(50%-0.75rem)] ${LG_WIDTH[cols]} lg:max-w-[360px]`;

  return (
    <>
      <Reveal className="text-center mb-10 md:mb-14 max-w-[640px] mx-auto">
        {eyebrow && (
          <p className="text-[10px] md:text-[11px] font-bold uppercase tracking-[2.5px] text-[#FCDB81] mb-3 md:mb-4">
            {eyebrow}
          </p>
        )}
        <h2 className="text-[26px] md:text-[34px] lg:text-[40px] font-bold text-white leading-[1.1] tracking-tight mb-4">
          {headingLines.map((line, i) => (
            <span key={i}>
              {line}
              {i < headingLines.length - 1 && <br />}
            </span>
          ))}
        </h2>
        {intro && (
          <p className="text-[14px] md:text-[15px] text-white/65 leading-relaxed">
            {intro}
          </p>
        )}
      </Reveal>

      <StaggerChildren className="flex flex-wrap justify-center gap-3.5 sm:gap-5 md:gap-6">
        {items.map((d) => (
          <div
            key={d.name}
            className={`group relative bg-white rounded-2xl overflow-hidden flex flex-row sm:flex-col shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1 ${cardWidth}`}
          >
            {/* Device image */}
            <div className="relative w-[40%] sm:w-auto flex-shrink-0 sm:aspect-[16/10] bg-white sm:bg-[#f4f6fb] overflow-hidden">
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 50vw, 360px"
                className="object-contain sm:object-cover object-center p-2 sm:p-0 transition-transform duration-500 group-hover:scale-[1.04]"
              />
            </div>
            {/* Content */}
            <div className="p-4 md:p-6 flex flex-col flex-1 min-w-0">
              <h3 className="text-[15px] sm:text-[17px] md:text-[19px] font-bold text-[#0d2461] mb-1.5 sm:mb-2 leading-snug">
                {d.name}
              </h3>
              <p className="text-[12.5px] md:text-[13.5px] text-[var(--text-secondary)] leading-relaxed mb-3.5 sm:mb-5 flex-1">
                {d.desc}
              </p>
              <a
                href={d.href}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-auto inline-flex items-center justify-center px-4 py-2.5 bg-[#EE4720] text-white text-[13px] md:text-[13.5px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-full"
              >
                {ctaLabel}
              </a>
            </div>
          </div>
        ))}
      </StaggerChildren>
    </>
  );
  }
