import Image from "next/image";
import { StaggerChildren } from "@/components/ScrollAnimations";

export type LineupItem = {
  name: string;
  desc?: string | null;
  img: string;
  href: string;
};

/**
 * Product cards for a financing page's lineup (e.g. the iPhone range).
 * Phones: one horizontal card per row (picture left, details right) so names
 * and descriptions stay readable. From sm: classic vertical cards, 2 then 4
 * per row.
 */
export default function ProductLineupGrid({
  items,
  applyLabel,
  unoptimized = false,
}: {
  items: LineupItem[];
  applyLabel: string;
  /** For editor-supplied image URLs on hosts next/image isn't configured for. */
  unoptimized?: boolean;
}) {
  return (
    <StaggerChildren className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5 md:gap-6">
      {items.map((d, i) => (
        <div
          key={`${d.name}-${i}`}
          className="group relative bg-white rounded-2xl overflow-hidden flex flex-row sm:flex-col shadow-[0_20px_60px_-30px_rgba(0,0,0,0.5)] transition-transform duration-300 hover:-translate-y-1"
        >
          <div className="relative w-[40%] sm:w-auto flex-shrink-0 sm:aspect-[16/10] bg-white sm:bg-[#f4f6fb] overflow-hidden">
            {d.img && (
              <Image
                src={d.img}
                alt={d.name}
                fill
                sizes="(max-width: 640px) 40vw, (max-width: 1024px) 50vw, 25vw"
                className="object-contain sm:object-cover object-center p-2 sm:p-0 transition-transform duration-500 group-hover:scale-[1.04]"
                unoptimized={unoptimized}
              />
            )}
          </div>
          <div className="p-4 md:p-6 flex flex-col flex-1 min-w-0">
            <h3 className="font-bold text-[#0d2461] mb-1.5 sm:mb-2">{d.name}</h3>
            {d.desc && (
              <p className="text-[12.5px] md:text-[13.5px] text-[var(--text-secondary)] leading-relaxed mb-3.5 sm:mb-5 flex-1">
                {d.desc}
              </p>
            )}
            <a
              href={d.href}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-auto inline-flex items-center justify-center px-4 py-2.5 bg-[#EE4720] text-white text-[13px] md:text-[13.5px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33] w-full"
            >
              {applyLabel}
            </a>
          </div>
        </div>
      ))}
    </StaggerChildren>
  );
}
