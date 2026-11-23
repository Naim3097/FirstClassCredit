/**
 * Shared height for every page's main banner, so they all match the homepage.
 *
 * The client's banner artwork is 2560×906. From tablet width up, a banner is
 * that shape (906 / 2560 = 35.39vw tall) with a 500px floor so the text always
 * fits on smaller laptops.
 */
export const BANNER_MIN_H = "md:min-h-[max(500px,35.39vw)]";

/** Same height, for banners that only go side-by-side from laptop width (About). */
export const BANNER_MIN_H_LG = "lg:min-h-[max(500px,35.39vw)]";

/** Phone banners whose artwork is portrait 812×1937 (1937 / 812 = 238.55vw). */
export const BANNER_PORTRAIT_MOBILE_MIN_H = "min-h-[238.55vw]";

/** Phone banners that reuse a landscape or square image. */
export const BANNER_MOBILE_MIN_H = "min-h-[520px]";
