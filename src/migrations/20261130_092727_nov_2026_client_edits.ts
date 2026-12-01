import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TYPE "public"."enum_financing_pages_why_us_cards_icon" ADD VALUE 'phone' BEFORE 'apple';
  ALTER TYPE "public"."enum_financing_pages_eligibility_rows_icon" ADD VALUE 'phone' BEFORE 'apple';
  ALTER TYPE "public"."enum_home_impact_motorcycle_stats_icon" ADD VALUE 'phone' BEFORE 'apple';
  ALTER TYPE "public"."enum_home_impact_smartphone_stats_icon" ADD VALUE 'phone' BEFORE 'apple';
  ALTER TYPE "public"."enum_eligibility_motorcycle_rows_icon" ADD VALUE 'phone' BEFORE 'apple';
  ALTER TYPE "public"."enum_eligibility_smartphone_rows_icon" ADD VALUE 'phone' BEFORE 'apple';
  CREATE TABLE "apply_device_models" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL
  );
  
  ALTER TABLE "hero_banners" ADD COLUMN "mobile_background_image_id" integer;
  ALTER TABLE "hero_banners_locales" ADD COLUMN "disclaimer" varchar;
  ALTER TABLE "home_impact_motorcycle_stats_locales" ADD COLUMN "note" varchar;
  ALTER TABLE "home_impact_smartphone_stats_locales" ADD COLUMN "note" varchar;
  ALTER TABLE "apply_device_models" ADD CONSTRAINT "apply_device_models_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apply_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "apply_device_models_order_idx" ON "apply_device_models" USING btree ("_order");
  CREATE INDEX "apply_device_models_parent_id_idx" ON "apply_device_models" USING btree ("_parent_id");
  ALTER TABLE "hero_banners" ADD CONSTRAINT "hero_banners_mobile_background_image_id_media_id_fk" FOREIGN KEY ("mobile_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "hero_banners_mobile_background_image_idx" ON "hero_banners" USING btree ("mobile_background_image_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "apply_device_models" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "apply_device_models" CASCADE;
  ALTER TABLE "hero_banners" DROP CONSTRAINT "hero_banners_mobile_background_image_id_media_id_fk";
  
  ALTER TABLE "financing_pages_why_us_cards" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "financing_pages_why_us_cards" ALTER COLUMN "icon" SET DEFAULT 'chart'::text;
  DROP TYPE "public"."enum_financing_pages_why_us_cards_icon";
  CREATE TYPE "public"."enum_financing_pages_why_us_cards_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "financing_pages_why_us_cards" ALTER COLUMN "icon" SET DEFAULT 'chart'::"public"."enum_financing_pages_why_us_cards_icon";
  ALTER TABLE "financing_pages_why_us_cards" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_financing_pages_why_us_cards_icon" USING "icon"::"public"."enum_financing_pages_why_us_cards_icon";
  ALTER TABLE "financing_pages_eligibility_rows" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "financing_pages_eligibility_rows" ALTER COLUMN "icon" SET DEFAULT 'document'::text;
  DROP TYPE "public"."enum_financing_pages_eligibility_rows_icon";
  CREATE TYPE "public"."enum_financing_pages_eligibility_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "financing_pages_eligibility_rows" ALTER COLUMN "icon" SET DEFAULT 'document'::"public"."enum_financing_pages_eligibility_rows_icon";
  ALTER TABLE "financing_pages_eligibility_rows" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_financing_pages_eligibility_rows_icon" USING "icon"::"public"."enum_financing_pages_eligibility_rows_icon";
  ALTER TABLE "home_impact_motorcycle_stats" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "home_impact_motorcycle_stats" ALTER COLUMN "icon" SET DEFAULT 'calendar'::text;
  DROP TYPE "public"."enum_home_impact_motorcycle_stats_icon";
  CREATE TYPE "public"."enum_home_impact_motorcycle_stats_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "home_impact_motorcycle_stats" ALTER COLUMN "icon" SET DEFAULT 'calendar'::"public"."enum_home_impact_motorcycle_stats_icon";
  ALTER TABLE "home_impact_motorcycle_stats" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_home_impact_motorcycle_stats_icon" USING "icon"::"public"."enum_home_impact_motorcycle_stats_icon";
  ALTER TABLE "home_impact_smartphone_stats" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "home_impact_smartphone_stats" ALTER COLUMN "icon" SET DEFAULT 'calendar'::text;
  DROP TYPE "public"."enum_home_impact_smartphone_stats_icon";
  CREATE TYPE "public"."enum_home_impact_smartphone_stats_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "home_impact_smartphone_stats" ALTER COLUMN "icon" SET DEFAULT 'calendar'::"public"."enum_home_impact_smartphone_stats_icon";
  ALTER TABLE "home_impact_smartphone_stats" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_home_impact_smartphone_stats_icon" USING "icon"::"public"."enum_home_impact_smartphone_stats_icon";
  ALTER TABLE "eligibility_motorcycle_rows" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "eligibility_motorcycle_rows" ALTER COLUMN "icon" SET DEFAULT 'person'::text;
  DROP TYPE "public"."enum_eligibility_motorcycle_rows_icon";
  CREATE TYPE "public"."enum_eligibility_motorcycle_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "eligibility_motorcycle_rows" ALTER COLUMN "icon" SET DEFAULT 'person'::"public"."enum_eligibility_motorcycle_rows_icon";
  ALTER TABLE "eligibility_motorcycle_rows" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_eligibility_motorcycle_rows_icon" USING "icon"::"public"."enum_eligibility_motorcycle_rows_icon";
  ALTER TABLE "eligibility_smartphone_rows" ALTER COLUMN "icon" SET DATA TYPE text;
  ALTER TABLE "eligibility_smartphone_rows" ALTER COLUMN "icon" SET DEFAULT 'person'::text;
  DROP TYPE "public"."enum_eligibility_smartphone_rows_icon";
  CREATE TYPE "public"."enum_eligibility_smartphone_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  ALTER TABLE "eligibility_smartphone_rows" ALTER COLUMN "icon" SET DEFAULT 'person'::"public"."enum_eligibility_smartphone_rows_icon";
  ALTER TABLE "eligibility_smartphone_rows" ALTER COLUMN "icon" SET DATA TYPE "public"."enum_eligibility_smartphone_rows_icon" USING "icon"::"public"."enum_eligibility_smartphone_rows_icon";
  DROP INDEX "hero_banners_mobile_background_image_idx";
  ALTER TABLE "hero_banners" DROP COLUMN "mobile_background_image_id";
  ALTER TABLE "hero_banners_locales" DROP COLUMN "disclaimer";
  ALTER TABLE "home_impact_motorcycle_stats_locales" DROP COLUMN "note";
  ALTER TABLE "home_impact_smartphone_stats_locales" DROP COLUMN "note";`)
}
