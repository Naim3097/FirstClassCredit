"use server";

import { headers } from "next/headers";
import { getPayload } from "payload";
import config from "@payload-config";

import type { Locale } from "@/lib/locale";

export type EnquiryInput = {
  name: string;
  email: string;
  phone: string;
  enquiry: string;
  message: string;
  locale: Locale;
  /** Honeypot — must stay empty. See `looksAutomated`. */
  website?: string;
};

export type EnquiryResult = { ok: true } | { ok: false; error: string };

const ENQUIRY_TYPES = ["motorcycle", "smartphone", "general"] as const;

// Generous ceilings — long enough for any real message, short enough that a
// single request can't dump megabytes into the database.
const MAX = { name: 200, email: 200, phone: 40, message: 5000 };

const RATE_LIMIT = { max: 3, windowMs: 60_000 };
// Bound on distinct IPs held in memory. Well above real traffic for this site;
// exists so a spray of forged IPs can't grow the map without limit.
const RATE_LIMIT_MAX_KEYS = 10_000;

/**
 * Submission timestamps per client IP, newest last.
 *
 * Deliberately in-process: it needs no external service and stops ordinary form
 * spam. The trade-off is that serverless instances don't share memory, so the
 * effective ceiling is `max` per instance rather than globally — a distributed
 * bot can exceed it. Move this to a shared store (Redis) or a Vercel WAF rate-
 * limit rule if that becomes a real problem.
 */
const submissions = new Map<string, number[]>();

/** The caller's IP, via the proxy headers Vercel sets. */
async function clientIp(): Promise<string> {
  const h = await headers();
  const forwarded = h.get("x-forwarded-for");
  // x-forwarded-for is a client-to-proxy chain; the first entry is the client.
  if (forwarded) return forwarded.split(",")[0]!.trim();
  return h.get("x-real-ip")?.trim() || "unknown";
}

/**
 * Record an attempt and report whether it exceeds the limit. Timestamps outside
 * the window are dropped on read, so entries expire without a background timer.
 */
function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const cutoff = now - RATE_LIMIT.windowMs;

  if (submissions.size > RATE_LIMIT_MAX_KEYS) {
    for (const [key, times] of submissions) {
      if (times.every((t) => t <= cutoff)) submissions.delete(key);
    }
    // Still oversized means the traffic is live, not stale — drop everything
    // rather than let the map grow unbounded. Worst case some callers get a
    // fresh allowance, which is the safe direction to fail.
    if (submissions.size > RATE_LIMIT_MAX_KEYS) submissions.clear();
  }

  const recent = (submissions.get(ip) ?? []).filter((t) => t > cutoff);
  if (recent.length >= RATE_LIMIT.max) {
    submissions.set(ip, recent);
    return true;
  }
  recent.push(now);
  submissions.set(ip, recent);
  return false;
}

/**
 * The form renders a hidden `website` field that a person never sees and so
 * never fills in. Bots that blindly complete every input give themselves away.
 */
function looksAutomated(input: EnquiryInput): boolean {
  return Boolean(input.website?.trim());
}

/**
 * Persist a Contact Us submission to the `enquiries` collection.
 *
 * Everything is re-validated here rather than trusted from the client: the
 * browser-side `required` attributes are a UX affordance, not a guarantee, and
 * a server action is a public HTTP endpoint that can be called with any payload.
 */
export async function submitEnquiry(
  input: EnquiryInput,
): Promise<EnquiryResult> {
  // Report success without saving: telling a bot it was caught only helps it
  // adapt, and a real visitor can never reach this branch.
  if (looksAutomated(input)) return { ok: true };

  if (isRateLimited(await clientIp())) {
    return { ok: false, error: "rate-limit" };
  }

  const name = input.name?.trim() ?? "";
  const email = input.email?.trim() ?? "";
  const phone = input.phone?.trim() ?? "";
  const message = input.message?.trim() ?? "";
  const enquiry = input.enquiry?.trim() ?? "";

  if (!name || !email || !phone || !message || !enquiry) {
    return { ok: false, error: "missing" };
  }
  if (
    name.length > MAX.name ||
    email.length > MAX.email ||
    phone.length > MAX.phone ||
    message.length > MAX.message
  ) {
    return { ok: false, error: "too-long" };
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { ok: false, error: "email" };
  }
  // Mirrors the input filter on the form: digits, spaces, dashes and a plus,
  // with at least 7 digits so a string of separators can't get through.
  if (!/^[\d+\-\s]+$/.test(phone) || (phone.match(/\d/g) ?? []).length < 7) {
    return { ok: false, error: "phone" };
  }
  if (!ENQUIRY_TYPES.includes(enquiry as (typeof ENQUIRY_TYPES)[number])) {
    return { ok: false, error: "enquiry" };
  }

  try {
    const payload = await getPayload({ config });
    await payload.create({
      collection: "enquiries",
      data: {
        name,
        email,
        phone,
        message,
        enquiryType: enquiry as (typeof ENQUIRY_TYPES)[number],
        status: "new",
        locale: input.locale === "ms" ? "ms" : "en",
      },
    });
    return { ok: true };
  } catch (err) {
    // Never surface the raw database error to the browser.
    console.error(
      "[enquiries] failed to save submission:",
      err instanceof Error ? err.message : err,
    );
    return { ok: false, error: "server" };
  }
}
