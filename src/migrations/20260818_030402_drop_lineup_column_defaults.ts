import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "eyebrow" DROP DEFAULT;
  ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "heading" DROP DEFAULT;
  ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "intro" DROP DEFAULT;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "eyebrow" SET DEFAULT 'The Lineup';
  ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "heading" SET DEFAULT 'The Complete iPhone 17 Lineup, Ready for You';
  ALTER TABLE "smartphone_lineup_locales" ALTER COLUMN "intro" SET DEFAULT 'Choose your perfect model. Apply today and upgrade to Apple''s most advanced iPhones yet.';`)
}
