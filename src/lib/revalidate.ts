import type {
  CollectionAfterChangeHook,
  CollectionAfterDeleteHook,
  GlobalAfterChangeHook,
} from "payload";

/**
 * Frontend pages are statically rendered, so an edit in the admin panel stays
 * invisible until Next.js is told its cache is stale. Every content collection
 * and global wires these hooks up so publishing takes effect immediately,
 * instead of waiting for the ISR window in `app/(frontend)/layout.tsx` or a
 * redeploy.
 *
 * `revalidatePath("/", "layout")` clears every route beneath the root layout —
 * both locales in one sweep. The site is small, and most documents (site
 * settings, services, FAQs) already appear on several pages, so tracking which
 * page embeds which document would cost more than it saves.
 */
async function revalidateSite(scope: string) {
  try {
    const { revalidatePath } = await import("next/cache");
    revalidatePath("/", "layout");
  } catch (err) {
    // These hooks also fire outside the Next.js server — `npm run seed`,
    // migrations, scripts — where next/cache has no store to invalidate.
    // Nothing is cached in those contexts, so skipping is correct.
    console.warn(
      `[revalidate] ${scope}: skipped (no Next.js cache context):`,
      err instanceof Error ? err.message : err,
    );
  }
}

export const revalidateCollection: CollectionAfterChangeHook = async ({
  doc,
  collection,
}) => {
  await revalidateSite(collection.slug);
  return doc;
};

export const revalidateCollectionDelete: CollectionAfterDeleteHook = async ({
  doc,
  collection,
}) => {
  await revalidateSite(`${collection.slug}:delete`);
  return doc;
};

export const revalidateGlobal: GlobalAfterChangeHook = async ({
  doc,
  global,
}) => {
  await revalidateSite(global.slug);
  return doc;
};

/** Spread into a collection config: `...revalidateHooks,` */
export const revalidateHooks = {
  hooks: {
    afterChange: [revalidateCollection],
    afterDelete: [revalidateCollectionDelete],
  },
};

/** Spread into a global config: `...revalidateGlobalHooks,` */
export const revalidateGlobalHooks = {
  hooks: {
    afterChange: [revalidateGlobal],
  },
};
