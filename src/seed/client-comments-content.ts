/**
 * Applies the client's website comments that live in the CMS rather than in
 * code (rounds R2, Nov 2026, and R3, Dec 2026):
 *
 * - Homepage banners: the new 2560×906 artwork plus the portrait mobile
 *   versions (uploaded from /public if the Media library doesn't have them
 *   yet), the new EN + BM copy, and "*T&C apply" under the motorcycle banner.
 * - Our Impact: "Maximum financing margin" 90% → 100% with a T&C note, and
 *   the Apple icon becomes the general Smartphone icon.
 *
 * Dry run by default — it only prints what would change. Add "-- --apply"
 * (both dashes: `payload run` only passes arguments after "--") to write:
 *   npx payload run src/seed/client-comments-content.ts
 *   npx payload run src/seed/client-comments-content.ts -- --apply
 *
 * Safe to run more than once. It writes to whatever DATABASE_URI (and Blob
 * token) the environment provides — check the "Target" line first.
 */
import path from "path";
import { getPayload } from "payload";
import config from "@payload-config";

type Doc = Record<string, unknown>;
type Lang = "en" | "ms";
type Copy = { title: string; body: string; disclaimer: string | null };

const APPLY = process.argv.includes("--apply");

const BANNERS: {
  label: string;
  match: (b: Doc) => boolean;
  image: { file: string; alt: string };
  mobile: { file: string; alt: string };
  copy: Record<Lang, Copy>;
}[] = [
  {
    label: "Motorcycle",
    match: (b) => b.howItWorksHref === "/financing-hp" || /motor/i.test(String(b.internalName ?? "")),
    image: { file: "home-banner-motorcycle.avif", alt: "Smiling rider on a motorcycle" },
    mobile: { file: "home-banner-motorcycle-mobile.avif", alt: "Smiling rider on a motorcycle" },
    copy: {
      en: {
        title: "Easy, Fixed-Rate\nMotorcycle Financing",
        body: "Finance up to 100%* of your motorcycle with fixed interest rates, terms up to 60 months, and zero surprises.",
        disclaimer: "*T&C apply",
      },
      ms: {
        title: "Pembiayaan Motosikal\nKadar Tetap yang Mudah",
        body: "Biayai sehingga 100%* harga motosikal anda dengan kadar faedah tetap, tempoh sehingga 60 bulan, dan tanpa sebarang kejutan.",
        disclaimer: "*Tertakluk kepada terma & syarat",
      },
    },
  },
  {
    label: "Smartphone",
    match: (b) => b.howItWorksHref === "/objective-financing" || /phone/i.test(String(b.internalName ?? "")),
    image: { file: "home-banner-phone.avif", alt: "Couple choosing a smartphone in a store" },
    mobile: { file: "home-banner-phone-mobile.avif", alt: "Couple choosing a smartphone in a store" },
    copy: {
      en: {
        title: "Smart Financing for\nYour Next Smartphone",
        body: "Upgrade your smartphone easily with hassle-free, accessible payment plans from First Class Credit across Kuching and beyond.",
        disclaimer: null,
      },
      ms: {
        title: "Pembiayaan Bijak untuk\nTelefon Pintar Baharu Anda",
        body: "Naik taraf telefon pintar anda dengan mudah melalui pelan bayaran yang tanpa kerumitan dan mudah diakses daripada First Class Credit, di Kuching dan sekitarnya.",
        disclaimer: null,
      },
    },
  },
];

const MARGIN: Record<Lang, { value: string; note: string }> = {
  en: { value: "100%", note: "*T&C apply" },
  ms: { value: "100%", note: "*Tertakluk kepada terma & syarat" },
};

/** Drops nulls so untranslated BM fields keep falling back to English. */
function onlyFilled(v: unknown): unknown {
  if (v && typeof v === "object" && "root" in (v as Doc)) return v; // rich text
  if (Array.isArray(v)) return v.map(onlyFilled);
  if (v && typeof v === "object") {
    const o: Doc = {};
    for (const [k, x] of Object.entries(v as Doc)) if (x !== null && x !== undefined) o[k] = onlyFilled(x);
    return o;
  }
  return v;
}

const short = (v: unknown) => JSON.stringify(v ?? null).replace(/\\n/g, " ").slice(0, 70);

const payload = await getPayload({ config });
const changes: string[] = [];

let host = "(not set)";
try {
  host = new URL(process.env.DATABASE_URI || "").host;
} catch {}
console.log(`Target: database ${host}, files on ${process.env.BLOB_READ_WRITE_TOKEN ? "Vercel Blob" : "this computer"}`);
console.log(APPLY ? "Mode: APPLY (writing changes)\n" : 'Mode: dry run (nothing is written; add "-- --apply")\n');

async function mediaId(file: string, alt: string): Promise<number | string | null> {
  const found = await payload.find({
    collection: "media",
    where: { filename: { equals: file } },
    limit: 1,
    depth: 0,
    overrideAccess: true,
  });
  if (found.docs[0]) return found.docs[0].id;
  changes.push(`Media: upload ${file}`);
  if (!APPLY) return null;
  const created = await payload.create({
    collection: "media",
    data: { alt } as never,
    filePath: path.resolve(process.cwd(), "public", file),
    overrideAccess: true,
  });
  return created.id;
}

// ── Homepage banners ────────────────────────────────────────────────────
const banners = await payload.find({
  collection: "hero-banners",
  limit: 50,
  depth: 0,
  locale: "en",
  overrideAccess: true,
});
for (const spec of BANNERS) {
  const doc = banners.docs.find((b) => spec.match(b as unknown as Doc)) as unknown as Doc | undefined;
  if (!doc) {
    console.warn(`! No "${spec.label}" homepage banner found — skipped`);
    continue;
  }
  const bg = await mediaId(spec.image.file, spec.image.alt);
  const bgMobile = await mediaId(spec.mobile.file, spec.mobile.alt);
  for (const lang of ["en", "ms"] as Lang[]) {
    const current = (await payload.findByID({
      collection: "hero-banners",
      id: doc.id as number,
      locale: lang,
      fallbackLocale: false as never,
      depth: 0,
      overrideAccess: true,
    })) as unknown as Doc;
    const want: Doc = { ...spec.copy[lang] };
    if (lang === "en") {
      want.backgroundImage = bg ?? `(new upload ${spec.image.file})`;
      want.mobileBackgroundImage = bgMobile ?? `(new upload ${spec.mobile.file})`;
    }
    const diff = Object.keys(want).filter((k) => JSON.stringify(current[k] ?? null) !== JSON.stringify(want[k]));
    for (const k of diff) changes.push(`Banner "${spec.label}" (${lang}) ${k}: ${short(current[k])} → ${short(want[k])}`);
    if (APPLY && diff.length) {
      await payload.update({
        collection: "hero-banners",
        id: doc.id as number,
        locale: lang,
        data: Object.fromEntries(diff.map((k) => [k, want[k]])) as never,
        depth: 0,
        overrideAccess: true,
      });
    }
  }
}

// ── Our Impact ──────────────────────────────────────────────────────────
for (const lang of ["en", "ms"] as Lang[]) {
  const impact = (await payload.findGlobal({
    slug: "home-impact",
    locale: lang,
    fallbackLocale: false as never,
    depth: 0,
    overrideAccess: true,
  })) as unknown as Doc;
  const moto = (impact.motorcycle ?? {}) as Doc;
  const phone = (impact.smartphone ?? {}) as Doc;
  const motoStats = ((moto.stats as Doc[]) ?? []).map((s) => ({ ...s }));
  const phoneStats = ((phone.stats as Doc[]) ?? []).map((s) => ({ ...s }));
  let touched = false;

  // The margin card: first stat whose value is a percentage of 80–99%.
  const margin = motoStats.find((s) => /^(8\d|9\d)\s?%$/.test(String(s.value ?? "").trim()))
    ?? motoStats.find((s) => String(s.value ?? "").trim() === MARGIN[lang].value);
  if (margin) {
    for (const k of ["value", "note"] as const) {
      if ((margin[k] ?? null) !== MARGIN[lang][k]) {
        changes.push(`Our Impact (${lang}) margin ${k}: ${short(margin[k])} → ${short(MARGIN[lang][k])}`);
        margin[k] = MARGIN[lang][k];
        touched = true;
      }
    }
  } else if (lang === "en") {
    console.warn("! Our Impact: no margin card found — skipped");
  }

  if (lang === "en") {
    for (const s of phoneStats) {
      if (s.icon === "apple") {
        changes.push(`Our Impact smartphone card "${String(s.label ?? "").slice(0, 40)}" icon: apple → phone`);
        s.icon = "phone";
        touched = true;
      }
    }
  }

  if (APPLY && touched) {
    const data =
      lang === "en"
        ? { motorcycle: { ...moto, stats: motoStats }, smartphone: { ...phone, stats: phoneStats } }
        : onlyFilled({ motorcycle: { ...moto, stats: motoStats } });
    await payload.updateGlobal({
      slug: "home-impact",
      locale: lang,
      data: data as never,
      depth: 0,
      overrideAccess: true,
    });
  }
}

console.log(changes.length ? changes.map((c) => `- ${c}`).join("\n") : "Nothing to change — already up to date.");
console.log(APPLY ? `\nApplied ${changes.length} change(s).` : `\n${changes.length} change(s) would be made. Re-run with "-- --apply" to write them.`);
process.exit(0);
