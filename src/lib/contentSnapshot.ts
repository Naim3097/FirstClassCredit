import fs from "fs";
import path from "path";
import snapshotData from "./contentSnapshot.data.json";

/**
 * Staging preview without a CMS database.
 *
 * The client reviews this branch on a Vercel preview that has no database, but
 * asked for the review version to show the live site's content (comments R3,
 * slide 2). So the answers to every CMS query the pages make are recorded from
 * a local copy of the live CMS into contentSnapshot.data.json (images and PDFs
 * copied to /public/cms-snapshot). When DATABASE_URI is not set and the
 * snapshot has data, content.ts reads from it instead of Payload. With a
 * database configured — as on the live site — none of this is used.
 *
 * Before going live, empty contentSnapshot.data.json (to `{}`) and delete
 * /public/cms-snapshot.
 */

type Args = Record<string, unknown>;
type Op = "find" | "findGlobal";

const data = snapshotData as Record<string, unknown>;

export const SNAPSHOT_AVAILABLE = Object.keys(data).length > 0;

/** Stable key for a query: operation + its arguments with sorted object keys. */
export function snapshotKey(op: Op, args: Args): string {
  const sort = (v: unknown): unknown =>
    Array.isArray(v)
      ? v.map(sort)
      : v && typeof v === "object"
        ? Object.fromEntries(
            Object.keys(v as Args)
              .sort()
              .map((k) => [k, sort((v as Args)[k])]),
          )
        : v;
  return `${op}:${JSON.stringify(sort(args))}`;
}

/** Answers find / findGlobal from the recorded snapshot. */
export function snapshotClient() {
  const answer = async (op: Op, args: Args) => {
    const key = snapshotKey(op, args);
    if (!(key in data)) throw new Error(`not in the content snapshot: ${key.slice(0, 140)}`);
    return structuredClone(data[key]);
  };
  return {
    find: (args: Args) => answer("find", args),
    findGlobal: (args: Args) => answer("findGlobal", args),
  };
}

/**
 * Recording (local only): with CONTENT_SNAPSHOT_RECORD=1, every find /
 * findGlobal answer is appended to .local/snapshot-record.jsonl while you
 * browse the dev server. .local/make-snapshot.mjs then builds the snapshot.
 */
export function maybeRecording<T extends object>(real: T): T {
  if (process.env.CONTENT_SNAPSHOT_RECORD !== "1") return real;
  const file = path.join(process.cwd(), ".local", "snapshot-record.jsonl");
  return new Proxy(real, {
    get(target, prop, receiver) {
      const original = Reflect.get(target, prop, receiver);
      if ((prop === "find" || prop === "findGlobal") && typeof original === "function") {
        return async (args: Args) => {
          const value = await original.call(target, args);
          fs.appendFileSync(file, JSON.stringify({ key: snapshotKey(prop, args), value }) + "\n");
          return value;
        };
      }
      return original;
    },
  });
}
