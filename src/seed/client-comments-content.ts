/**
 * Applies the client's website comments that live in the CMS rather than in
 * code (rounds R2, Nov 2026, R3 and R4, Dec 2026):
 *
 * - Homepage banners: the new 2560×906 artwork plus the portrait mobile
 *   versions (uploaded from /public if the Media library doesn't have them
 *   yet), the new EN + BM copy, and "*T&C apply" under the motorcycle banner.
 * - Our Impact: "Maximum financing margin" 90% → 100%* with a T&C note, and
 *   the Apple icon becomes the general Smartphone icon.
 * - FAQs "What is the maximum financing margin and tenure?" and "What is the
 *   maximum amount financed?": 90% → 100%* plus a "*T&C Apply" line (R4),
 *   in every FAQ list they appear in.
 * - Resources page FAQs (Dec 2026): adds the built-in Motorcycle questions the
 *   CMS never had (the team's own questions keep their place), and restores
 *   lists, links and the representative example in answers the first seed
 *   flattened — only where the team hasn't edited them.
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
import type { FAQItem } from "@/components/FAQAccordion";
import { motorcycleResourcesFAQ } from "@/data/motorcycleResourcesFAQ";
import { motorcycleResourcesFAQms } from "@/data/motorcycleResourcesFAQ.bm";
import { smartphoneResourcesFAQ } from "@/data/smartphoneFAQ";
import { smartphoneResourcesFAQms } from "@/data/smartphoneFAQ.bm";
import { answerToRichText, flattenedSeedText, isPlainParagraph, richTextPlain } from "./faqRichText";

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
  en: { value: "100%*", note: "*T&C apply" },
  ms: { value: "100%*", note: "*Tertakluk kepada terma & syarat" },
};

/** FAQ answers that state the margin (R4): 100%* plus a T&C line. */
const FAQ_MARGIN: { label: string; question: RegExp }[] = [
  { label: "maximum financing margin and tenure", question: /maximum financing margin and tenure/i },
  { label: "maximum amount financed", question: /maximum amount financed/i },
];
const FAQ_TC_LINE: Record<Lang, string> = {
  en: "*T&C Apply",
  ms: "*Tertakluk kepada terma & syarat",
};
const FAQ_MARGIN_TEXT = /(up to|sehingga)\s+(?:8\d|9\d|100)\s?%\*?/g;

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

let host = "(not set)";
try {
  host = new URL(process.env.DATABASE_URI || "").host;
} catch {}
console.log(`Target: database ${host}, files on ${process.env.BLOB_READ_WRITE_TOKEN ? "Vercel Blob" : "this computer"}`);
console.log(APPLY ? "Mode: APPLY (writing changes)\n" : 'Mode: dry run (nothing is written; add "-- --apply")\n');

// On a hosted database, new banner images must go to Vercel Blob: saved on
// this computer instead, the website couldn't show them.
const localDb = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/.test(host);
if (APPLY && !localDb && !process.env.BLOB_READ_WRITE_TOKEN) {
  console.error(
    "Stopped: BLOB_READ_WRITE_TOKEN is not set, so new banner images would be saved on this computer instead of Vercel Blob. Add the production token to .env and run again.",
  );
  process.exit(1);
}

// Content only: Payload must not push schema changes from here (outside
// production it would) — the database structure changes via `npm run migrate`.
process.env.PAYLOAD_MIGRATING = "true";

const payload = await getPayload({ config });
const changes: string[] = [];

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

  // The margin card: the first stat whose value is a percentage of 80–100%.
  const margin = motoStats.find((s) => /^(8\d|9\d|100)\s?%\*?$/.test(String(s.value ?? "").trim()));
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

// ── Resources page FAQs ─────────────────────────────────────────────────
// The first seed never stored the Motorcycle list, so once the team added a
// question of its own (Nov 2026) the page showed only that one. It also
// flattened answers with lists, links or the representative example into one
// paragraph. Add the missing built-in questions — the team's own keep their
// order — and restore answers still exactly as that seed left them.
const RESOURCES_FAQS: {
  category: "resources-motorcycle" | "resources-smartphone";
  en: FAQItem[];
  ms: FAQItem[];
}[] = [
  { category: "resources-motorcycle", en: motorcycleResourcesFAQ, ms: motorcycleResourcesFAQms },
  { category: "resources-smartphone", en: smartphoneResourcesFAQ, ms: smartphoneResourcesFAQms },
];
const sameText = (a: unknown, b: unknown) =>
  String(a ?? "").replace(/\s+/g, " ").trim() === String(b ?? "").replace(/\s+/g, " ").trim();

for (const list of RESOURCES_FAQS) {
  const { docs } = await payload.find({
    collection: "faqs",
    where: { category: { equals: list.category } },
    locale: "en",
    limit: 500,
    depth: 0,
    overrideAccess: true,
  });
  const isBuiltIn = (question: unknown) => list.en.some((f) => sameText(f.question, question));
  // Built-in questions take the free order numbers in sequence, around the
  // team's own questions.
  const teamOrders = new Set(docs.filter((d) => !isBuiltIn(d.question)).map((d) => d.order ?? 0));
  let nextOrder = 0;
  for (let i = 0; i < list.en.length; i++) {
    while (teamOrders.has(nextOrder)) nextOrder++;
    const order = nextOrder++;
    const en = list.en[i];
    const ms = list.ms[i] as FAQItem | undefined;
    const doc = docs.find((d) => sameText(d.question, en.question));

    if (!doc) {
      changes.push(`FAQ ${list.category}: add "${en.question}"`);
      if (APPLY) {
        const created = await payload.create({
          collection: "faqs",
          locale: "en",
          data: { category: list.category, order, question: en.question, answer: answerToRichText(en.answer) } as never,
          depth: 0,
          overrideAccess: true,
        });
        if (ms) {
          await payload.update({
            collection: "faqs",
            id: created.id,
            locale: "ms",
            data: { question: ms.question, answer: answerToRichText(ms.answer) } as never,
            depth: 0,
            overrideAccess: true,
          });
        }
      }
      continue;
    }

    for (const [lang, item] of [["en", en], ["ms", ms]] as [Lang, FAQItem | undefined][]) {
      if (!item) continue;
      const current = (await payload.findByID({
        collection: "faqs",
        id: doc.id,
        locale: lang,
        fallbackLocale: false as never,
        depth: 0,
        overrideAccess: true,
      })) as unknown as Doc;
      if (!sameText(current.question, item.question)) continue; // reworded by the team
      if (richTextPlain(current.answer) !== flattenedSeedText(item.answer)) continue; // edited by the team
      if (!isPlainParagraph(current.answer)) continue; // already has its structure
      const answer = answerToRichText(item.answer);
      if (isPlainParagraph(answer)) continue; // a plain answer lost nothing
      changes.push(`FAQ ${list.category}: restore the formatting of "${en.question}" (${lang})`);
      if (APPLY) {
        await payload.update({
          collection: "faqs",
          id: doc.id,
          locale: lang,
          data: { answer } as never,
          depth: 0,
          overrideAccess: true,
        });
      }
    }
  }
}

// ── FAQ answers that state the margin (R4) ──────────────────────────────
type Node = Doc & { children?: Node[]; text?: string; type?: string };
const textNodes = (n: Node): Node[] =>
  n.type === "text" ? [n] : (n.children ?? []).flatMap((c) => textNodes(c));

const faqs = await payload.find({
  collection: "faqs",
  limit: 1000,
  depth: 0,
  locale: "en",
  overrideAccess: true,
});
// The same question sits in several lists (homepage, product page,
// Resources): update every one.
const marginFaqs = FAQ_MARGIN.flatMap((spec) => {
  const matches = faqs.docs.filter((f) => spec.question.test(String((f as unknown as Doc).question ?? "")));
  if (!matches.length) console.warn(`! No FAQ "${spec.label}" found — skipped`);
  return matches.map((doc) => ({ spec, doc }));
});
for (const { spec, doc } of marginFaqs) {
  for (const lang of ["en", "ms"] as Lang[]) {
    const current = (await payload.findByID({
      collection: "faqs",
      id: doc.id,
      locale: lang,
      fallbackLocale: false as never,
      depth: 0,
      overrideAccess: true,
    })) as unknown as Doc;
    const answer = current.answer as { root?: Node } | null;
    if (!answer?.root) continue; // untranslated: keeps falling back to English
    const next = structuredClone(answer) as { root: Node };
    const notes: string[] = [];
    for (const t of textNodes(next.root)) {
      const replaced = String(t.text ?? "").replace(FAQ_MARGIN_TEXT, "$1 100%*");
      if (replaced !== t.text) {
        t.text = replaced;
        notes.push("100%*");
      }
    }
    const hasTc = textNodes(next.root).some((t) => String(t.text ?? "").trim() === FAQ_TC_LINE[lang]);
    const firstPara = (next.root.children ?? []).find((c) => c.type === "paragraph");
    if (!hasTc && firstPara?.children?.[0]) {
      const para = structuredClone(firstPara);
      para.children = [{ ...firstPara.children[0], text: FAQ_TC_LINE[lang] }];
      next.root.children = [...(next.root.children ?? []), para];
      notes.push(`"${FAQ_TC_LINE[lang]}" line`);
    }
    if (notes.length) {
      changes.push(`FAQ "${spec.label}" [${doc.category}] (${lang}): ${notes.join(" + ")}`);
      if (APPLY) {
        await payload.update({
          collection: "faqs",
          id: doc.id,
          locale: lang,
          data: { answer: next } as never,
          depth: 0,
          overrideAccess: true,
        });
      }
    }
  }
}

console.log(changes.length ? changes.map((c) => `- ${c}`).join("\n") : "Nothing to change — already up to date.");
console.log(APPLY ? `\nApplied ${changes.length} change(s).` : `\n${changes.length} change(s) would be made. Re-run with "-- --apply" to write them.`);
process.exit(0);
