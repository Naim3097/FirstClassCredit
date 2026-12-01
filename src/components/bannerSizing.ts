/**
 * Shared sizing for every page's main banner.
 *
 * Tablet and desktop: the client's banner artwork is 2560×906, so from tablet
 * width up a banner is that shape (906 / 2560 = 35.39vw tall) with a 500px
 * floor so the text always fits on smaller laptops.
 */
export const BANNER_MIN_H = "md:min-h-[max(500px,35.39vw)]";

/** Same height, for banners that only go side-by-side from laptop width (About). */
export const BANNER_MIN_H_LG = "lg:min-h-[max(500px,35.39vw)]";

/**
 * Phones: every banner is the copy followed by this full-width 16:9 picture
 * strip, so all pages share one compact pattern whose height follows the copy.
 */
export const PHONE_HERO_MEDIA = "w-full aspect-video md:hidden";

/**
 * Phones, banners with the client's portrait mobile artwork (812×1937, empty
 * top for text, subject below): a slightly taller 4:3 picture, cropped to the
 * subject (client comments R3, slide 8).
 */
export const PHONE_HERO_ART = "w-full aspect-[4/3] md:hidden";

/** Crop for the portrait mobile artwork in the 4:3 phone picture. */
export const PHONE_ART_POSITION = "center 66%";

/**
 * Phones, "scene" view: a square picture cropped lower, showing more of the
 * artwork around the subject — e.g. the phone boxes on the table on the
 * Smartphone page (client comments R4, slide 7).
 */
export const PHONE_HERO_ART_SCENE = "w-full aspect-square md:hidden";
export const PHONE_ART_SCENE_POSITION = "center 81%";

/** Phones: padding around the banner copy, shared by every page banner. */
export const PHONE_HERO_COPY_PAD = "pt-9 pb-7";
