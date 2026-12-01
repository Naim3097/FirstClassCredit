import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TABLE "documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"url" varchar,
  	"thumbnail_u_r_l" varchar,
  	"filename" varchar,
  	"mime_type" varchar,
  	"filesize" numeric,
  	"width" numeric,
  	"height" numeric,
  	"focal_x" numeric,
  	"focal_y" numeric
  );
  
  ALTER TABLE "financing_pages" ADD COLUMN "eligibility_pds_file_id" integer;
  ALTER TABLE "payload_locked_documents_rels" ADD COLUMN "documents_id" integer;
  ALTER TABLE "site_settings_locales" ADD COLUMN "motorcycle_pds_id" integer;
  ALTER TABLE "site_settings_locales" ADD COLUMN "smartphone_pds_id" integer;
  CREATE INDEX "documents_updated_at_idx" ON "documents" USING btree ("updated_at");
  CREATE INDEX "documents_created_at_idx" ON "documents" USING btree ("created_at");
  CREATE UNIQUE INDEX "documents_filename_idx" ON "documents" USING btree ("filename");
  ALTER TABLE "financing_pages" ADD CONSTRAINT "financing_pages_eligibility_pds_file_id_documents_id_fk" FOREIGN KEY ("eligibility_pds_file_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_documents_fk" FOREIGN KEY ("documents_id") REFERENCES "public"."documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_motorcycle_pds_id_documents_id_fk" FOREIGN KEY ("motorcycle_pds_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_smartphone_pds_id_documents_id_fk" FOREIGN KEY ("smartphone_pds_id") REFERENCES "public"."documents"("id") ON DELETE set null ON UPDATE no action;
  CREATE INDEX "financing_pages_eligibility_eligibility_pds_file_idx" ON "financing_pages" USING btree ("eligibility_pds_file_id");
  CREATE INDEX "payload_locked_documents_rels_documents_id_idx" ON "payload_locked_documents_rels" USING btree ("documents_id");
  CREATE INDEX "site_settings_motorcycle_pds_idx" ON "site_settings_locales" USING btree ("motorcycle_pds_id","_locale");
  CREATE INDEX "site_settings_smartphone_pds_idx" ON "site_settings_locales" USING btree ("smartphone_pds_id","_locale");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "documents" DISABLE ROW LEVEL SECURITY;
  DROP TABLE "documents" CASCADE;
  ALTER TABLE "financing_pages" DROP CONSTRAINT "financing_pages_eligibility_pds_file_id_documents_id_fk";
  
  ALTER TABLE "payload_locked_documents_rels" DROP CONSTRAINT "payload_locked_documents_rels_documents_fk";
  
  ALTER TABLE "site_settings_locales" DROP CONSTRAINT "site_settings_locales_motorcycle_pds_id_documents_id_fk";
  
  ALTER TABLE "site_settings_locales" DROP CONSTRAINT "site_settings_locales_smartphone_pds_id_documents_id_fk";
  
  DROP INDEX "financing_pages_eligibility_eligibility_pds_file_idx";
  DROP INDEX "payload_locked_documents_rels_documents_id_idx";
  DROP INDEX "site_settings_motorcycle_pds_idx";
  DROP INDEX "site_settings_smartphone_pds_idx";
  ALTER TABLE "financing_pages" DROP COLUMN "eligibility_pds_file_id";
  ALTER TABLE "payload_locked_documents_rels" DROP COLUMN "documents_id";
  ALTER TABLE "site_settings_locales" DROP COLUMN "motorcycle_pds_id";
  ALTER TABLE "site_settings_locales" DROP COLUMN "smartphone_pds_id";`)
}
