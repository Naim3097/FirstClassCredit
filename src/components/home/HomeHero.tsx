"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { HeroReveal } from "@/components/ScrollAnimations";
import {
  BANNER_MIN_H,
  PHONE_ART_POSITION,
  PHONE_HERO_ART,
  PHONE_HERO_COPY_PAD,
  PHONE_HERO_MEDIA,
} from "@/components/bannerSizing";

export type HeroSlide = {
  key: string;
  eyebrow: string;
  /** Title text; "\n" becomes a line break. */
  title: string;
  body: string;
  /** Optional small print under the buttons, e.g. "*T&C apply". */
  disclaimer?: string;
  /** Wide artwork, 2560×906 (Blob URL or local /public path). */
  bg: string;
  /** Portrait artwork, 812×1937 — used beside the copy on tablets. */
  bgMobile?: string;
  applyHref: string;
  howHref: string;
  applyLabel: string;
  howLabel: string;
};

/** Time each banner stays up before the carousel moves on. */
const AUTO_ADVANCE_MS = 7000;

function Title({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, i) => (
        <span key={i}>
          {line}
          {i < lines.length - 1 && <br className="hidden sm:block" />}
          {i < lines.length - 1 && " "}
        </span>
      ))}
    </>
  );
}

/** Long headlines (typically BM) step down a size so every slide fits. */
function titleClasses(title: string) {
  const longest = Math.max(...title.split("\n").map((l) => l.trim().length));
  const size =
    longest > 20
      ? "text-[28px]! md:text-[30px]! lg:text-[36px]! xl:text-[46px]!"
      : "text-[30px]! md:text-[34px]! lg:text-[40px]! xl:text-[52px]!";
  return `${size} font-bold text-[#253A7D] leading-[1.12]! tracking-[-0.02em]! [text-wrap:balance] mb-4 md:mb-5`;
}

/** One slide's copy. Rendered for every slide so the banner keeps one height. */
function SlideCopy({ slide, active }: { slide: HeroSlide; active: boolean }) {
  const Heading = active ? "h1" : "p";
  return (
    <>
      <p className="text-[11px] md:text-[12px] font-bold uppercase tracking-[1.5px] text-[#EE4720] mb-3 md:mb-4">
        {slide.eyebrow}
      </p>
      <Heading className={titleClasses(slide.title)}>
        <Title text={slide.title} />
      </Heading>
      <p className="text-[14px] md:text-[15px] lg:text-[16px] xl:text-[17px] text-[#272A33]/85 max-w-[480px] mb-6 md:mb-8 leading-[1.6]">
        {slide.body}
      </p>
      {/* Phones: an equal-width pair; from sm: buttons sized to their labels */}
      <div className="grid grid-cols-2 gap-3 sm:flex sm:items-center md:gap-4 sm:flex-wrap">
        <a
          href={slide.applyHref}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={active ? undefined : -1}
          className="inline-flex items-center justify-center px-3 sm:px-6 md:px-5 lg:px-7 py-3 md:py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg whitespace-nowrap transition-all duration-300 hover:bg-[#F18F33]"
        >
          {slide.applyLabel}
        </a>
        <Link
          href={slide.howHref}
          tabIndex={active ? undefined : -1}
          className="inline-flex items-center justify-center px-3 sm:px-6 md:px-5 lg:px-7 py-[10px] md:py-[12px] border-2 border-[#253A7D] text-[#253A7D] text-[14px] md:text-[15px] font-semibold rounded-lg whitespace-nowrap transition-all duration-300 hover:bg-[#253A7D] hover:text-white"
        >
          {slide.howLabel}
        </Link>
      </div>
      {slide.disclaimer && (
        <p className="mt-3 md:mt-4 text-[11px] md:text-[12px] text-[#272A33]/70">
          {slide.disclaimer}
        </p>
      )}
    </>
  );
}

export default function HomeHero({ slides }: { slides: HeroSlide[] }) {
  const [activeHero, setActiveHero] = useState(0);
  // Bumped whenever the user interacts, to (re)start the auto-rotate timer.
  const [interaction, setInteraction] = useState(0);
  const heroRef = useRef<HTMLElement | null>(null);

  // Auto-rotate the hero between services (respects reduced-motion).
  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(
      () => setActiveHero((i) => (i + 1) % slides.length),
      AUTO_ADVANCE_MS
    );
    return () => clearInterval(id);
  }, [interaction, slides.length]);

  const goTo = (i: number) => {
    setActiveHero((i + slides.length) % slides.length);
    setInteraction((n) => n + 1);
  };

  // Swipe support (mobile): horizontal drag changes the active slide.
  useEffect(() => {
    const el = heroRef.current;
    if (!el) return;
    let startX: number | null = null;
    const onStart = (e: TouchEvent) => {
      startX = e.touches[0]?.clientX ?? null;
    };
    const onEnd = (e: TouchEvent) => {
      if (startX === null) return;
      const dx = (e.changedTouches[0]?.clientX ?? startX) - startX;
      startX = null;
      if (Math.abs(dx) < 45) return; // ignore taps / tiny drags
      setActiveHero(
        (i) => (i + (dx < 0 ? 1 : -1) + slides.length) % slides.length
      );
      setInteraction((n) => n + 1);
    };
    el.addEventListener("touchstart", onStart, { passive: true });
    el.addEventListener("touchend", onEnd, { passive: true });
    return () => {
      el.removeEventListener("touchstart", onStart);
      el.removeEventListener("touchend", onEnd);
    };
  }, [slides.length]);

  if (slides.length === 0) return null;
  const active = Math.min(activeHero, slides.length - 1);
  const copyWidth =
    "[grid-area:1/1] self-start md:self-center max-w-[600px] md:max-w-[54%] lg:max-w-[48%] xl:max-w-[600px]";

  return (
    <section
      ref={heroRef}
      className={`relative flex flex-col md:flex-row bg-white overflow-hidden ${BANNER_MIN_H}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* Tablet & desktop artwork, cross-fading per slide */}
      <div className="absolute inset-0 hidden md:block" aria-hidden>
        {slides.map((s, i) => (
          <div
            key={s.key}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Tablets & small laptops: the wide artwork would be cropped
                until the person sits under the headline, so the copy keeps
                the left side and the portrait artwork fills the right. */}
            <div
              className="absolute inset-y-0 right-0 w-[45%] lg:w-[48%] bg-cover xl:hidden"
              style={{
                backgroundImage: `url('${s.bgMobile || s.bg}')`,
                backgroundPosition: s.bgMobile ? "center 78%" : "right center",
              }}
            >
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, #ffffff 0%, rgba(255,255,255,0) 28%)",
                }}
              />
            </div>
            {/* Desktop: the full 2560×906 artwork. */}
            <div
              className="absolute inset-0 bg-cover bg-right hidden xl:block"
              style={{ backgroundImage: `url('${s.bg}')` }}
            />
          </div>
        ))}
      </div>

      {/* Copy — every slide occupies the same grid cell (only the active one
          is visible), so the banner keeps one height while it rotates. */}
      <div
        className={`relative z-10 flex-1 w-full max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 ${PHONE_HERO_COPY_PAD} md:py-10 flex flex-col md:justify-center`}
      >
        <div className="grid">
          {slides.map((s, i) =>
            i === active ? (
              <HeroReveal key={`on-${s.key}`} className={copyWidth}>
                <SlideCopy slide={s} active />
              </HeroReveal>
            ) : (
              <div
                key={`off-${s.key}`}
                className={`${copyWidth} invisible`}
                aria-hidden
              >
                <SlideCopy slide={s} active={false} />
              </div>
            )
          )}
        </div>
      </div>

      {/* Phones: the artwork follows the copy — the client's portrait mobile
          artwork cropped to the subject when a slide has one (R3, slide 8),
          otherwise the wide artwork as a 16:9 strip. */}
      <div
        className={`relative ${slides.some((s) => s.bgMobile) ? PHONE_HERO_ART : PHONE_HERO_MEDIA}`}
        aria-hidden
      >
        {slides.map((s, i) => (
          <div
            key={s.key}
            className={`absolute inset-0 bg-cover transition-opacity duration-1000 ease-out ${
              active === i ? "opacity-100" : "opacity-0"
            }`}
            style={{
              backgroundImage: `url('${s.bgMobile || s.bg}')`,
              backgroundPosition: s.bgMobile ? PHONE_ART_POSITION : "right center",
            }}
          />
        ))}
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, #ffffff 0%, rgba(255,255,255,0) 38%)",
          }}
        />
      </div>

      {/* Slide indicators */}
      {slides.length > 1 && (
        <div className="absolute z-10 bottom-3 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur px-3 py-2 shadow-[0_4px_16px_-8px_rgba(13,36,97,0.4)]">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show banner ${i + 1} of ${slides.length}`}
              aria-current={active === i}
              className={`relative h-2 rounded-full transition-all duration-300 before:absolute before:-inset-x-1.5 before:-inset-y-4 before:content-[''] ${
                active === i
                  ? "w-7 bg-[#253A7D]"
                  : "w-2 bg-[#253A7D]/30 hover:bg-[#253A7D]/60"
              }`}
            />
          ))}
        </div>
      )}
    </section>
  );
}
