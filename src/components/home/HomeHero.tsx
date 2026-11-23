"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { HeroReveal } from "@/components/ScrollAnimations";
import {
  BANNER_MIN_H,
  BANNER_PORTRAIT_MOBILE_MIN_H,
} from "@/components/bannerSizing";

export type HeroSlide = {
  key: string;
  eyebrow: string;
  /** Title text; "\n" becomes a line break. */
  title: string;
  body: string;
  /** Optional small print under the buttons, e.g. "*T&C apply". */
  disclaimer?: string;
  /** Tablet/desktop artwork, 2560×906 (Blob URL or local /public path). */
  bg: string;
  /** Phone artwork, 812×1937. Falls back to `bg` when not set. */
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
  const slide = slides[Math.min(activeHero, slides.length - 1)];

  return (
    <section
      ref={heroRef}
      className={`relative flex bg-white overflow-hidden ${BANNER_PORTRAIT_MOBILE_MIN_H} ${BANNER_MIN_H}`}
      style={{ touchAction: "pan-y" }}
    >
      {/* Cross-fading artwork: visual on the right, light fade on the left */}
      <div className="absolute inset-0" aria-hidden>
        {slides.map((s, i) => (
          <div
            key={s.key}
            className={`absolute inset-0 transition-opacity duration-1000 ease-out ${
              activeHero === i ? "opacity-100" : "opacity-0"
            }`}
          >
            <div
              className="absolute inset-0 bg-cover bg-bottom md:hidden"
              style={{ backgroundImage: `url('${s.bgMobile || s.bg}')` }}
            />
            <div
              className="absolute inset-0 bg-cover bg-right hidden md:block"
              style={{ backgroundImage: `url('${s.bg}')` }}
            />
          </div>
        ))}
        {/* Where the artwork gets cropped (tablet / small laptop), keep the
            copy on a light background so it stays legible. */}
        <div
          className="absolute inset-0 hidden md:block xl:hidden"
          style={{
            background:
              "linear-gradient(90deg, rgba(255,255,255,0.95) 0%, rgba(255,255,255,0.85) 40%, rgba(255,255,255,0) 64%)",
          }}
        />
      </div>

      <div className="relative z-10 w-full max-w-[1200px] mx-auto px-5 md:px-10 lg:px-16 pt-9 pb-20 md:py-12 flex flex-col justify-start md:justify-center">
        <HeroReveal key={slide.key} className="max-w-[600px]">
          <p className="text-[11px] md:text-[12px] font-bold uppercase tracking-[1.5px] text-[#EE4720] mb-3 md:mb-4">
            {slide.eyebrow}
          </p>
          {/* Size comes from the global h1 rule (globals.css), like every page. */}
          <h1 className="font-bold text-[#253A7D] mb-4 md:mb-5">
            <Title text={slide.title} />
          </h1>
          <p className="text-[14px] md:text-[17px] text-[#272A33]/85 max-w-[480px] mb-7 md:mb-8 leading-[1.6]">
            {slide.body}
          </p>
          <div className="flex items-center gap-3 md:gap-4 flex-wrap">
            <a
              href={slide.applyHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center px-6 md:px-7 py-3 md:py-3.5 bg-[#EE4720] text-white text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#F18F33]"
            >
              {slide.applyLabel}
            </a>
            <Link
              href={slide.howHref}
              className="inline-flex items-center justify-center px-6 md:px-7 py-[10px] md:py-[12px] border-2 border-[#253A7D] text-[#253A7D] text-[14px] md:text-[15px] font-semibold rounded-lg transition-all duration-300 hover:bg-[#253A7D] hover:text-white"
            >
              {slide.howLabel}
            </Link>
          </div>
          {slide.disclaimer && (
            <p className="mt-4 text-[11px] md:text-[12px] text-[#272A33]/70">
              {slide.disclaimer}
            </p>
          )}
        </HeroReveal>
      </div>

      {/* Slide indicators */}
      {slides.length > 1 && (
        <div className="absolute z-10 bottom-5 md:bottom-6 left-1/2 -translate-x-1/2 flex items-center gap-2.5 rounded-full bg-white/80 backdrop-blur px-3 py-2 shadow-[0_4px_16px_-8px_rgba(13,36,97,0.4)]">
          {slides.map((s, i) => (
            <button
              key={s.key}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show banner ${i + 1} of ${slides.length}`}
              aria-current={activeHero === i}
              className={`h-2 rounded-full transition-all duration-300 ${
                activeHero === i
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
