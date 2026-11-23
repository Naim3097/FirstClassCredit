import type { HeroSlide } from "./HomeHero";
import type { HeroBanner, Media } from "@/payload-types";
import { localizeHref, type Locale } from "@/lib/locale";

type Labels = { apply: string; how: string };

function imageUrl(v: number | Media | null | undefined): string {
  return v && typeof v === "object" && v.url ? v.url : "";
}

/**
 * Map CMS hero banners to the shape HomeHero renders. Hrefs are localized for
 * the current locale; button labels come from the caller (localized in code).
 */
export function bannersToSlides(
  banners: HeroBanner[],
  locale: Locale,
  labels: Labels,
): HeroSlide[] {
  return banners.map((b) => ({
    key: String(b.id),
    eyebrow: b.eyebrow,
    title: b.title,
    body: b.body,
    disclaimer: b.disclaimer || undefined,
    bg: imageUrl(b.backgroundImage),
    bgMobile: imageUrl(b.mobileBackgroundImage) || undefined,
    applyHref: localizeHref(b.applyHref, locale),
    howHref: localizeHref(b.howItWorksHref, locale),
    applyLabel: labels.apply,
    howLabel: labels.how,
  }));
}
