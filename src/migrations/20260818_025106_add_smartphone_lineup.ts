import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "smartphone_lineup" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "smartphone_lineup_locales" (
  	"eyebrow" varchar DEFAULT 'The Lineup',
  	"heading" varchar DEFAULT 'The Complete iPhone 17 Lineup, Ready for You' NOT NULL,
  	"intro" varchar DEFAULT 'Choose your perfect model. Apply today and upgrade to Apple''s most advanced iPhones yet.',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "smartphone_lineup_locales" ADD CONSTRAINT "smartphone_lineup_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."smartphone_lineup"("id") ON DELETE cascade ON UPDATE no action;
  CREATE UNIQUE INDEX "smartphone_lineup_locales_locale_parent_id_unique" ON "smartphone_lineup_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "smartphone_lineup" CASCADE;
  DROP TABLE "smartphone_lineup_locales" CASCADE;`)
}
