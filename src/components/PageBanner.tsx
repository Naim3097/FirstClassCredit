import Image from "next/image";
import { HeroReveal } from "@/components/ScrollAnimations";
import {
  BANNER_MIN_H,
  BANNER_MOBILE_MIN_H,
  BANNER_PORTRAIT_MOBILE_MIN_H,
} from "@/components/bannerSizing";

/** Navy fade over a photo, so white copy on the left stays legible. */
const PHOTO_FADE =
  "linear-gradient(90deg, #0d2461 0%, #0d2461 20%, rgba(13,36,97,0.75) 38%, rgba(13,36,97,0.15) 60%, rgba(13,36,97,0) 100%)";

/**
 * Banner artwork already carries a navy panel on the left. It is only topped
 * up where the artwork gets cropped (tablet / small laptop).
 */
const ARTWORK_FADE =
  "linear-gradient(90deg, #253A7D 0%, rgba(37,58,125,0.92) 40%, rgba(37,58,125,0) 64%)";

/**
 * Main banner for inner pages (motorcycle, smartphone, resources, contact,
 * financing templates). Every page shares one height — see bannerSizing.ts.
 */
export default function PageBanner({
  eyebrow,
  eyebrowClassName = "text-[#47A7DD]",
  title,
  body,
  children,
  disclaimer,
  image,
  mobileImage,
  mobileImageClassName = "object-center",
  artwork = false,
  optimize = true,
}: {
  eyebrow?: string | null;
  eyebrowClassName?: string;
  title: React.ReactNode;
  body?: React.ReactNode;
  /** Buttons / links shown under the body. */
  children?: React.ReactNode;
  /** Optional small print under the buttons, e.g. "*T&C apply". */
  disclaimer?: string;
  /** Tablet/desktop image; the visual should sit on the right. */
  image?: string;
  /** Phone image; falls back to `image`. */
  mobileImage?: string;
  /** object-position for the phone image, e.g. "object-[70%_center]". */
  mobileImageClassName?: string;
  /**
   * `true` for the client's banner artwork: 2560×906 with a navy panel on the
   * left, plus an 812×1937 portrait phone version with room for the copy at
   * the top. `false` for ordinary photos, which get a navy fade instead.
   */
  artwork?: boolean;
  /** Use next/image. Turn off for editor-supplied URLs on unknown hosts. */
  optimize?: boolean;
}) {
  const mobileSrc = mobileImage || image;
  const mobilePosition = artwork ? "object-bottom" : mobileImageClassName;

  return (
    <section
      className={`relative flex overflow-hidden ${
        artwork ? "bg-[#253A7D]" : "bg-[#0d2461]"
      } ${artwork ? BANNER_PORTRAIT_MOBILE_MIN_H : BANNER_MOBILE_MIN_H} ${BANNER_MIN_H}`}
    >
      <div className="absolute inset-0" aria-hidden>
        {optimize ? (
          <>
            {mobileSrc && (
              <Image
                src={mobileSrc}
                alt=""
                fill
                sizes="100vw"
                className={`object-cover md:hidden ${mobilePosition}`}
                priority
              />
            )}
            {image && (
              <Image
                src={image}
                alt=""
                fill
                sizes="100vw"
                className="object-cover object-right hidden md:block"
                priority
              />
            )}
          </>
        ) : (
          <>
            {mobileSrc && (
              <div
                className={`absolute inset-0 bg-cover md:hidden ${
                  artwork ? "bg-bottom" : "bg-center"
                }`}
                style={{ backgroundImage: `url('${mobileSrc}')` }}
              />
            )}
            {image && (
              <div
                className="absolute inset-0 bg-cover bg-right hidden md:block"
                style={{ backgroundImage: `url('${image}')` }}
              />
            )}
          </>
        )}
        {artwork ? (
          <div
            className="absolute inset-0 hidden md:block xl:hidden"
            style={{ background: ARTWORK_FADE }}
          />
        ) : (
          <>
            <div className="absolute inset-0" style={{ background: PHOTO_FADE }} />
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0d2461]/30 to-transparent" />
          </>
        )}
      </div>

      <div
        className={`relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 md:py-8 flex md:items-center ${
          artwork ? "pt-10 pb-16 items-start" : "py-14 items-center"
        }`}
      >
        <HeroReveal className="max-w-[600px]">
          {eyebrow && (
            <p
              className={`text-[10px] md:text-[11px] font-bold uppercase tracking-[2.5px] md:tracking-[3px] mb-4 md:mb-5 ${eyebrowClassName}`}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="text-[30px] sm:text-[36px] md:text-[38px] lg:text-[42px] xl:text-[46px] font-bold leading-[1.08] text-white tracking-[-0.02em] mb-4 md:mb-5">
            {title}
          </h1>
          {body && (
            <p className="text-[14px] md:text-[15px] text-white/75 max-w-[520px] mb-6 md:mb-7 leading-[1.65]">
              {body}
            </p>
          )}
          {children && (
            <div className="flex items-center gap-5 md:gap-7 flex-wrap">
              {children}
            </div>
          )}
          {disclaimer && (
            <p className="mt-3 text-[11px] md:text-[12px] text-white/60">
              {disclaimer}
            </p>
          )}
        </HeroReveal>
      </div>
    </section>
  );
}
