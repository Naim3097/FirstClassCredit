/**
 * The CMS asks for the `src` URL from Google Maps → Share → Embed, but the
 * copy button there hands you the whole `<iframe …>` snippet, which is the
 * easier thing to paste. Dropping that snippet straight into an iframe's src
 * makes the browser treat it as a relative path and render the site's own 404
 * page inside the frame, so pull the URL out of either form.
 *
 * Returns null when the value can't produce an absolute http(s) URL, letting
 * callers fall back rather than render a broken frame.
 */
export function mapEmbedUrl(value: string | null | undefined): string | null {
  const raw = value?.trim();
  if (!raw) return null;

  const fromIframe = raw.match(/<iframe[^>]*\ssrc=["']([^"']+)["']/i)?.[1];
  const url = (fromIframe ?? raw).trim();

  return /^https?:\/\//i.test(url) ? url : null;
}
