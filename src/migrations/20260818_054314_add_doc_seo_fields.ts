import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "blog_posts_locales" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "blog_posts_locales" ADD COLUMN "seo_description" varchar;
  ALTER TABLE "financing_pages_locales" ADD COLUMN "seo_title" varchar;
  ALTER TABLE "financing_pages_locales" ADD COLUMN "seo_description" varchar;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "blog_posts_locales" DROP COLUMN "seo_title";
  ALTER TABLE "blog_posts_locales" DROP COLUMN "seo_description";
  ALTER TABLE "financing_pages_locales" DROP COLUMN "seo_title";
  ALTER TABLE "financing_pages_locales" DROP COLUMN "seo_description";`)
}
