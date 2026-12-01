import Image from "next/image";
import { HeroReveal } from "@/components/ScrollAnimations";
import {
  BANNER_MIN_H,
  PHONE_ART_POSITION,
  PHONE_ART_SCENE_POSITION,
  PHONE_HERO_ART,
  PHONE_HERO_ART_SCENE,
  PHONE_HERO_MEDIA,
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

/** One background picture, via next/image or (for unknown hosts) CSS. */
function Layer({
  src,
  optimize,
  className,
  position,
}: {
  src: string;
  optimize: boolean;
  className: string;
  position: string;
}) {
  return optimize ? (
    <Image
      src={src}
      alt=""
      fill
      sizes="100vw"
      priority
      className={`object-cover ${className}`}
      style={{ objectPosition: position }}
    />
  ) : (
    <div
      className={`absolute inset-0 bg-cover ${className}`}
      style={{ backgroundImage: `url('${src}')`, backgroundPosition: position }}
    />
  );
}

/**
 * Main banner for inner pages (motorcycle, smartphone, resources, contact,
 * financing templates).
 *
 * Tablet and desktop: copy over the picture, every page sharing one height
 * (see bannerSizing.ts).
 *
 * Phones: the same compact pattern on every page — the copy first on the
 * page's banner colour, then the picture as a full-width 16:9 strip that
 * fades up into it. The height follows the copy, so short and long
 * headlines both sit naturally without a forced fixed height.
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
  mobilePosition = "center",
  artwork = false,
  phoneArtView = "subject",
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
  /**
   * Photos: an alternative crop for the phone strip (falls back to `image`).
   * Artwork: the 812×1937 portrait version, used for the tablet split.
   */
  mobileImage?: string;
  /** CSS position of the phone strip's picture, e.g. "center 70%". */
  mobilePosition?: string;
  /**
   * `true` for the client's banner artwork: 2560×906 with a navy panel on the
   * left (plus an 812×1937 portrait version). `false` for ordinary photos,
   * which get a navy fade instead.
   */
  artwork?: boolean;
  /**
   * Phones, with portrait artwork: "subject" crops a 4:3 picture to the
   * person; "scene" shows a square picture with more of the setting.
   */
  phoneArtView?: "subject" | "scene";
  /** Use next/image. Turn off for editor-supplied URLs on unknown hosts. */
  optimize?: boolean;
}) {
  const bg = artwork ? "#253A7D" : "#0d2461";
  // Phones: the client's portrait mobile artwork when there is one (cropped to
  // the subject or the wider scene); otherwise the wide image as a 16:9 strip.
  const phoneArt = Boolean(artwork && mobileImage);
  const scene = phoneArt && phoneArtView === "scene";
  const phoneSrc = mobileImage || image;
  const phonePosition = phoneArt
    ? scene
      ? PHONE_ART_SCENE_POSITION
      : PHONE_ART_POSITION
    : artwork
      ? "right center"
      : mobilePosition;

  return (
    <section
      className={`relative flex flex-col md:flex-row overflow-hidden ${BANNER_MIN_H}`}
      style={{ backgroundColor: bg }}
    >
      {/* Tablet & desktop backgrounds */}
      <div className="absolute inset-0 hidden md:block" aria-hidden>
        {/* Tablets (artwork): the wide art would crop the person under the
            headline, so the portrait art fills the right part instead. */}
        {artwork && mobileImage && (
          <div className="absolute inset-y-0 right-0 w-[46%] lg:hidden">
            <Layer src={mobileImage} optimize={optimize} className="" position="center 78%" />
            <div
              className="absolute inset-0"
              style={{
                background:
                  "linear-gradient(90deg, #253A7D 0%, rgba(37,58,125,0) 30%)",
              }}
            />
          </div>
        )}
        {image && (
          <Layer
            src={image}
            optimize={optimize}
            className={artwork ? "hidden lg:block" : ""}
            position="right center"
          />
        )}
        {artwork ? (
          <div
            className="absolute inset-0 hidden lg:block xl:hidden"
            style={{ background: ARTWORK_FADE }}
          />
        ) : (
          <>
            <div className="absolute inset-0" style={{ background: PHOTO_FADE }} />
            <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-[#0d2461]/30 to-transparent" />
          </>
        )}
      </div>

      {/* Copy */}
      <div className="relative z-10 flex-1 w-full max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 pt-9 pb-7 md:py-8 flex md:items-center">
        <HeroReveal
          className={`max-w-[600px] ${artwork ? "md:max-w-[52%] lg:max-w-[600px]" : ""}`}
        >
          {eyebrow && (
            <p
              className={`text-[11px] font-bold uppercase tracking-[2px] md:tracking-[3px] mb-3 md:mb-5 ${eyebrowClassName}`}
            >
              {eyebrow}
            </p>
          )}
          <h1 className="max-md:text-[30px]! font-bold leading-[1.08] text-white tracking-[-0.02em] mb-4 md:mb-5">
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

      {/* Phones: the picture follows the copy */}
      {phoneSrc && (
        <div
          className={`relative ${scene ? PHONE_HERO_ART_SCENE : phoneArt ? PHONE_HERO_ART : PHONE_HERO_MEDIA}`}
          aria-hidden
        >
          <Layer src={phoneSrc} optimize={optimize} className="" position={phonePosition} />
          <div
            className="absolute inset-0"
            style={{
              background: `linear-gradient(180deg, ${bg} 0%, ${bg}00 38%)`,
            }}
          />
        </div>
      )}
    </section>
  );
}
