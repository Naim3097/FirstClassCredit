import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   CREATE TYPE "public"."_locales" AS ENUM('en', 'ms');
  CREATE TYPE "public"."enum_hero_banners_accent" AS ENUM('sky', 'gold');
  CREATE TYPE "public"."enum_faqs_category" AS ENUM('home-motorcycle', 'home-smartphone', 'motorcycle-page', 'smartphone-page', 'resources-motorcycle', 'resources-smartphone');
  CREATE TYPE "public"."enum_financing_pages_why_us_cards_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TYPE "public"."enum_financing_pages_eligibility_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TYPE "public"."enum_financing_pages_hero_accent" AS ENUM('gold', 'sky');
  CREATE TYPE "public"."enum_home_impact_motorcycle_stats_style" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_home_impact_motorcycle_stats_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TYPE "public"."enum_home_impact_smartphone_stats_style" AS ENUM('light', 'navy');
  CREATE TYPE "public"."enum_home_impact_smartphone_stats_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TYPE "public"."enum_eligibility_motorcycle_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TYPE "public"."enum_eligibility_smartphone_rows_icon" AS ENUM('calendar', 'bolt', 'percent', 'clock', 'apple', 'person', 'document', 'income', 'shield', 'chart');
  CREATE TABLE "users_sessions" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"created_at" timestamp(3) with time zone,
  	"expires_at" timestamp(3) with time zone NOT NULL
  );
  
  CREATE TABLE "users" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"email" varchar NOT NULL,
  	"reset_password_token" varchar,
  	"reset_password_expiration" timestamp(3) with time zone,
  	"salt" varchar,
  	"hash" varchar,
  	"login_attempts" numeric DEFAULT 0,
  	"lock_until" timestamp(3) with time zone
  );
  
  CREATE TABLE "media" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"alt" varchar NOT NULL,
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
  
  CREATE TABLE "hero_banners" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"internal_name" varchar NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"order" numeric DEFAULT 0,
  	"accent" "enum_hero_banners_accent" DEFAULT 'sky' NOT NULL,
  	"background_image_id" integer NOT NULL,
  	"apply_href" varchar DEFAULT '/apply' NOT NULL,
  	"how_it_works_href" varchar DEFAULT '/financing-hp' NOT NULL,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "hero_banners_locales" (
  	"eyebrow" varchar NOT NULL,
  	"title" varchar NOT NULL,
  	"body" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "faqs" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"category" "enum_faqs_category" NOT NULL,
  	"order" numeric DEFAULT 0,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "faqs_locales" (
  	"question" varchar NOT NULL,
  	"answer" jsonb NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "services" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"href" varchar NOT NULL,
  	"order" numeric DEFAULT 0,
  	"enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "services_locales" (
  	"name" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "testimonials" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"author_name" varchar NOT NULL,
  	"featured" boolean DEFAULT false,
  	"order" numeric DEFAULT 0,
  	"enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "testimonials_locales" (
  	"quote" varchar NOT NULL,
  	"descriptor" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "smartphone_products" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar NOT NULL,
  	"image_id" integer NOT NULL,
  	"apply_href" varchar DEFAULT '/apply?type=smartphone',
  	"order" numeric DEFAULT 0,
  	"enabled" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "smartphone_products_locales" (
  	"description" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "blog_posts" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"published_at" timestamp(3) with time zone,
  	"enabled" boolean DEFAULT true,
  	"image_id" integer,
  	"image_url" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "blog_posts_locales" (
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"reading_time" varchar,
  	"excerpt" varchar NOT NULL,
  	"body" jsonb NOT NULL,
  	"callout" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "financing_pages_why_us_cards" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_financing_pages_why_us_cards_icon" DEFAULT 'chart'
  );
  
  CREATE TABLE "financing_pages_why_us_cards_locales" (
  	"title" varchar,
  	"desc" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "financing_pages_lineup_products" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"image_id" integer,
  	"image_url" varchar,
  	"apply_href" varchar DEFAULT '/apply'
  );
  
  CREATE TABLE "financing_pages_lineup_products_locales" (
  	"name" varchar,
  	"desc" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "financing_pages_eligibility_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_financing_pages_eligibility_rows_icon" DEFAULT 'document'
  );
  
  CREATE TABLE "financing_pages_eligibility_rows_locales" (
  	"label" varchar,
  	"value" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "financing_pages_faq" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL
  );
  
  CREATE TABLE "financing_pages_faq_locales" (
  	"question" varchar NOT NULL,
  	"answer" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "financing_pages" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"title" varchar NOT NULL,
  	"slug" varchar NOT NULL,
  	"enabled" boolean DEFAULT true,
  	"hero_accent" "enum_financing_pages_hero_accent" DEFAULT 'gold',
  	"hero_background_image_id" integer,
  	"hero_background_image_url" varchar,
  	"hero_apply_href" varchar DEFAULT '/apply',
  	"lineup_enabled" boolean DEFAULT true,
  	"eligibility_check_href" varchar DEFAULT '/apply',
  	"eligibility_pds_url" varchar,
  	"calculator_enabled" boolean DEFAULT true,
  	"calculator_min_amount" numeric DEFAULT 3000,
  	"calculator_max_amount" numeric DEFAULT 10000,
  	"calculator_step" numeric DEFAULT 500,
  	"calculator_default_amount" numeric DEFAULT 4000,
  	"calculator_default_tenure" numeric DEFAULT 24,
  	"calculator_tenures" varchar DEFAULT '12,24,36',
  	"calculator_pds_url" varchar,
  	"cta_button_href" varchar DEFAULT '/apply',
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "financing_pages_locales" (
  	"hero_eyebrow" varchar,
  	"hero_title" varchar,
  	"hero_body" varchar,
  	"hero_apply_label" varchar DEFAULT 'Apply Now',
  	"why_us_heading" varchar,
  	"lineup_eyebrow" varchar,
  	"lineup_heading" varchar,
  	"lineup_body" varchar,
  	"eligibility_eyebrow" varchar DEFAULT 'Before You Apply',
  	"eligibility_heading" varchar,
  	"eligibility_intro" varchar,
  	"eligibility_check_label" varchar DEFAULT 'Check If You Qualify',
  	"eligibility_pds_label" varchar DEFAULT 'View the Product Disclosure Sheet (PDS)',
  	"calculator_eyebrow" varchar DEFAULT 'Plan your budget',
  	"calculator_heading" varchar,
  	"calculator_body" varchar,
  	"cta_heading" varchar,
  	"cta_body" varchar,
  	"cta_button_label" varchar DEFAULT 'Apply Now',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "payload_kv" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar NOT NULL,
  	"data" jsonb NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"global_slug" varchar,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_locked_documents_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer,
  	"media_id" integer,
  	"hero_banners_id" integer,
  	"faqs_id" integer,
  	"services_id" integer,
  	"testimonials_id" integer,
  	"smartphone_products_id" integer,
  	"blog_posts_id" integer,
  	"financing_pages_id" integer
  );
  
  CREATE TABLE "payload_preferences" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"key" varchar,
  	"value" jsonb,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "payload_preferences_rels" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"order" integer,
  	"parent_id" integer NOT NULL,
  	"path" varchar NOT NULL,
  	"users_id" integer
  );
  
  CREATE TABLE "payload_migrations" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"name" varchar,
  	"batch" numeric,
  	"updated_at" timestamp(3) with time zone DEFAULT now() NOT NULL,
  	"created_at" timestamp(3) with time zone DEFAULT now() NOT NULL
  );
  
  CREATE TABLE "site_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"company_name" varchar DEFAULT 'First Class Credit Sdn. Bhd.',
  	"registration_no" varchar DEFAULT '201801009791 (1271805-K)',
  	"address" varchar DEFAULT 'Lot 538, Ground Floor, Section 6,
  KTLD, Jalan Satok,
  93400 Kuching, Sarawak',
  	"operating_hours_time" varchar DEFAULT '8:30 AM – 5:30 PM',
  	"phone" varchar DEFAULT '+60 82-237878',
  	"email" varchar DEFAULT 'hello@firstclasscredit.com.my',
  	"whatsapp_number" varchar DEFAULT '60169328901',
  	"whatsapp_display" varchar DEFAULT '+60 16-932 8901',
  	"social_instagram" varchar DEFAULT 'https://www.instagram.com/firstclasscredit.my/',
  	"social_facebook" varchar DEFAULT 'https://www.facebook.com/firstclasscredit.my',
  	"social_tiktok" varchar DEFAULT 'https://www.tiktok.com/@firstclasscredit_my',
  	"map_embed_src" varchar,
  	"map_link" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "site_settings_locales" (
  	"operating_hours_days" varchar DEFAULT 'Mon – Fri',
  	"motorcycle_pds_url" varchar DEFAULT '/motorcycle-hp-pds.pdf',
  	"smartphone_pds_url" varchar DEFAULT '/smartphone-hp-pds.pdf',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "home_impact_motorcycle_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_home_impact_motorcycle_stats_style" DEFAULT 'light',
  	"icon" "enum_home_impact_motorcycle_stats_icon" DEFAULT 'calendar'
  );
  
  CREATE TABLE "home_impact_motorcycle_stats_locales" (
  	"value" varchar,
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_impact_smartphone_stats" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"style" "enum_home_impact_smartphone_stats_style" DEFAULT 'light',
  	"icon" "enum_home_impact_smartphone_stats_icon" DEFAULT 'calendar'
  );
  
  CREATE TABLE "home_impact_smartphone_stats_locales" (
  	"value" varchar,
  	"label" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "home_impact" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"motorcycle_button_href" varchar,
  	"motorcycle_plate_image_id" integer,
  	"smartphone_button_href" varchar,
  	"smartphone_plate_image_id" integer,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "home_impact_locales" (
  	"eyebrow" varchar DEFAULT 'Our Impact',
  	"motorcycle_tab" varchar NOT NULL,
  	"motorcycle_heading" varchar NOT NULL,
  	"motorcycle_body" varchar NOT NULL,
  	"motorcycle_button_text" varchar,
  	"motorcycle_plate_eyebrow" varchar,
  	"motorcycle_plate_text" varchar,
  	"motorcycle_plate_badge" varchar,
  	"smartphone_tab" varchar NOT NULL,
  	"smartphone_heading" varchar NOT NULL,
  	"smartphone_body" varchar NOT NULL,
  	"smartphone_button_text" varchar,
  	"smartphone_plate_eyebrow" varchar,
  	"smartphone_plate_text" varchar,
  	"smartphone_plate_badge" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "about_partner" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"logo_id" integer,
  	"link_url" varchar,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "about_partner_locales" (
  	"eyebrow" varchar DEFAULT 'Our Partner',
  	"heading" varchar DEFAULT 'Powered by JomKaki Motor' NOT NULL,
  	"body" jsonb NOT NULL,
  	"link_label" varchar DEFAULT 'Visit JomKaki Motor',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "eligibility_motorcycle_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_eligibility_motorcycle_rows_icon" DEFAULT 'person'
  );
  
  CREATE TABLE "eligibility_motorcycle_rows_locales" (
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "eligibility_smartphone_rows" (
  	"_order" integer NOT NULL,
  	"_parent_id" integer NOT NULL,
  	"id" varchar PRIMARY KEY NOT NULL,
  	"icon" "enum_eligibility_smartphone_rows_icon" DEFAULT 'person'
  );
  
  CREATE TABLE "eligibility_smartphone_rows_locales" (
  	"label" varchar NOT NULL,
  	"value" varchar NOT NULL,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" varchar NOT NULL
  );
  
  CREATE TABLE "eligibility" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "eligibility_locales" (
  	"motorcycle_eyebrow" varchar DEFAULT 'Before You Apply',
  	"motorcycle_heading" varchar DEFAULT 'Eligibility & Documents' NOT NULL,
  	"motorcycle_intro" varchar,
  	"smartphone_eyebrow" varchar DEFAULT 'Before You Apply',
  	"smartphone_heading" varchar DEFAULT 'Eligibility & Documents' NOT NULL,
  	"smartphone_intro" varchar,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "terms" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "terms_locales" (
  	"title" varchar DEFAULT 'Terms of Service',
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "privacy" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "privacy_locales" (
  	"title" varchar DEFAULT 'Privacy Notice',
  	"content" jsonb,
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  CREATE TABLE "apply_settings" (
  	"id" serial PRIMARY KEY NOT NULL,
  	"motorcycle_enabled" boolean DEFAULT true,
  	"smartphone_enabled" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_condition" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_brand" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_year" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_tenure" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_price" boolean DEFAULT true,
  	"motorcycle_fields_financing_details_downpayment" boolean DEFAULT true,
  	"motorcycle_fields_financial_profile_employment" boolean DEFAULT true,
  	"motorcycle_fields_financial_profile_salary" boolean DEFAULT true,
  	"motorcycle_fields_financial_profile_commitments" boolean DEFAULT true,
  	"motorcycle_fields_financial_profile_location" boolean DEFAULT true,
  	"motorcycle_fields_financial_profile_credit_issues" boolean DEFAULT true,
  	"motorcycle_fields_personal_details_age" boolean DEFAULT true,
  	"motorcycle_fields_personal_details_nric" boolean DEFAULT true,
  	"motorcycle_fields_personal_details_email" boolean DEFAULT true,
  	"motorcycle_fields_personal_details_preferred_comm" boolean DEFAULT true,
  	"motorcycle_fields_personal_details_payslip" boolean DEFAULT true,
  	"smartphone_fields_financing_details_device_model" boolean DEFAULT true,
  	"smartphone_fields_financing_details_smartphone_tenure" boolean DEFAULT true,
  	"smartphone_fields_financial_profile_employment" boolean DEFAULT true,
  	"smartphone_fields_financial_profile_salary" boolean DEFAULT true,
  	"smartphone_fields_financial_profile_commitments" boolean DEFAULT true,
  	"smartphone_fields_financial_profile_location" boolean DEFAULT true,
  	"smartphone_fields_financial_profile_credit_issues" boolean DEFAULT true,
  	"smartphone_fields_personal_details_age" boolean DEFAULT true,
  	"smartphone_fields_personal_details_nric" boolean DEFAULT true,
  	"smartphone_fields_personal_details_email" boolean DEFAULT true,
  	"smartphone_fields_personal_details_preferred_comm" boolean DEFAULT true,
  	"smartphone_fields_personal_details_payslip" boolean DEFAULT true,
  	"updated_at" timestamp(3) with time zone,
  	"created_at" timestamp(3) with time zone
  );
  
  CREATE TABLE "apply_settings_locales" (
  	"motorcycle_label" varchar DEFAULT 'First Class Motorcycle HP Financing',
  	"smartphone_label" varchar DEFAULT 'First Class Smartphone HP Financing',
  	"id" serial PRIMARY KEY NOT NULL,
  	"_locale" "_locales" NOT NULL,
  	"_parent_id" integer NOT NULL
  );
  
  ALTER TABLE "users_sessions" ADD CONSTRAINT "users_sessions_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "hero_banners" ADD CONSTRAINT "hero_banners_background_image_id_media_id_fk" FOREIGN KEY ("background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "hero_banners_locales" ADD CONSTRAINT "hero_banners_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."hero_banners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "faqs_locales" ADD CONSTRAINT "faqs_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "services_locales" ADD CONSTRAINT "services_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "testimonials_locales" ADD CONSTRAINT "testimonials_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "smartphone_products" ADD CONSTRAINT "smartphone_products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "smartphone_products_locales" ADD CONSTRAINT "smartphone_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."smartphone_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "blog_posts" ADD CONSTRAINT "blog_posts_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "blog_posts_locales" ADD CONSTRAINT "blog_posts_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_why_us_cards" ADD CONSTRAINT "financing_pages_why_us_cards_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_why_us_cards_locales" ADD CONSTRAINT "financing_pages_why_us_cards_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages_why_us_cards"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_lineup_products" ADD CONSTRAINT "financing_pages_lineup_products_image_id_media_id_fk" FOREIGN KEY ("image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "financing_pages_lineup_products" ADD CONSTRAINT "financing_pages_lineup_products_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_lineup_products_locales" ADD CONSTRAINT "financing_pages_lineup_products_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages_lineup_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_eligibility_rows" ADD CONSTRAINT "financing_pages_eligibility_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_eligibility_rows_locales" ADD CONSTRAINT "financing_pages_eligibility_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages_eligibility_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_faq" ADD CONSTRAINT "financing_pages_faq_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages_faq_locales" ADD CONSTRAINT "financing_pages_faq_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages_faq"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "financing_pages" ADD CONSTRAINT "financing_pages_hero_background_image_id_media_id_fk" FOREIGN KEY ("hero_background_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "financing_pages_locales" ADD CONSTRAINT "financing_pages_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_locked_documents"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_media_fk" FOREIGN KEY ("media_id") REFERENCES "public"."media"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_hero_banners_fk" FOREIGN KEY ("hero_banners_id") REFERENCES "public"."hero_banners"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_faqs_fk" FOREIGN KEY ("faqs_id") REFERENCES "public"."faqs"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_services_fk" FOREIGN KEY ("services_id") REFERENCES "public"."services"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_testimonials_fk" FOREIGN KEY ("testimonials_id") REFERENCES "public"."testimonials"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_smartphone_products_fk" FOREIGN KEY ("smartphone_products_id") REFERENCES "public"."smartphone_products"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_blog_posts_fk" FOREIGN KEY ("blog_posts_id") REFERENCES "public"."blog_posts"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_locked_documents_rels" ADD CONSTRAINT "payload_locked_documents_rels_financing_pages_fk" FOREIGN KEY ("financing_pages_id") REFERENCES "public"."financing_pages"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_parent_fk" FOREIGN KEY ("parent_id") REFERENCES "public"."payload_preferences"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "payload_preferences_rels" ADD CONSTRAINT "payload_preferences_rels_users_fk" FOREIGN KEY ("users_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "site_settings_locales" ADD CONSTRAINT "site_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."site_settings"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_impact_motorcycle_stats" ADD CONSTRAINT "home_impact_motorcycle_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_impact_motorcycle_stats_locales" ADD CONSTRAINT "home_impact_motorcycle_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_impact_motorcycle_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_impact_smartphone_stats" ADD CONSTRAINT "home_impact_smartphone_stats_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_impact_smartphone_stats_locales" ADD CONSTRAINT "home_impact_smartphone_stats_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_impact_smartphone_stats"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "home_impact" ADD CONSTRAINT "home_impact_motorcycle_plate_image_id_media_id_fk" FOREIGN KEY ("motorcycle_plate_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_impact" ADD CONSTRAINT "home_impact_smartphone_plate_image_id_media_id_fk" FOREIGN KEY ("smartphone_plate_image_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "home_impact_locales" ADD CONSTRAINT "home_impact_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."home_impact"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "about_partner" ADD CONSTRAINT "about_partner_logo_id_media_id_fk" FOREIGN KEY ("logo_id") REFERENCES "public"."media"("id") ON DELETE set null ON UPDATE no action;
  ALTER TABLE "about_partner_locales" ADD CONSTRAINT "about_partner_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."about_partner"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eligibility_motorcycle_rows" ADD CONSTRAINT "eligibility_motorcycle_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eligibility_motorcycle_rows_locales" ADD CONSTRAINT "eligibility_motorcycle_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eligibility_motorcycle_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eligibility_smartphone_rows" ADD CONSTRAINT "eligibility_smartphone_rows_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eligibility_smartphone_rows_locales" ADD CONSTRAINT "eligibility_smartphone_rows_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eligibility_smartphone_rows"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "eligibility_locales" ADD CONSTRAINT "eligibility_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."eligibility"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "terms_locales" ADD CONSTRAINT "terms_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."terms"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "privacy_locales" ADD CONSTRAINT "privacy_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."privacy"("id") ON DELETE cascade ON UPDATE no action;
  ALTER TABLE "apply_settings_locales" ADD CONSTRAINT "apply_settings_locales_parent_id_fk" FOREIGN KEY ("_parent_id") REFERENCES "public"."apply_settings"("id") ON DELETE cascade ON UPDATE no action;
  CREATE INDEX "users_sessions_order_idx" ON "users_sessions" USING btree ("_order");
  CREATE INDEX "users_sessions_parent_id_idx" ON "users_sessions" USING btree ("_parent_id");
  CREATE INDEX "users_updated_at_idx" ON "users" USING btree ("updated_at");
  CREATE INDEX "users_created_at_idx" ON "users" USING btree ("created_at");
  CREATE UNIQUE INDEX "users_email_idx" ON "users" USING btree ("email");
  CREATE INDEX "media_updated_at_idx" ON "media" USING btree ("updated_at");
  CREATE INDEX "media_created_at_idx" ON "media" USING btree ("created_at");
  CREATE UNIQUE INDEX "media_filename_idx" ON "media" USING btree ("filename");
  CREATE INDEX "hero_banners_background_image_idx" ON "hero_banners" USING btree ("background_image_id");
  CREATE INDEX "hero_banners_updated_at_idx" ON "hero_banners" USING btree ("updated_at");
  CREATE INDEX "hero_banners_created_at_idx" ON "hero_banners" USING btree ("created_at");
  CREATE UNIQUE INDEX "hero_banners_locales_locale_parent_id_unique" ON "hero_banners_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "faqs_updated_at_idx" ON "faqs" USING btree ("updated_at");
  CREATE INDEX "faqs_created_at_idx" ON "faqs" USING btree ("created_at");
  CREATE UNIQUE INDEX "faqs_locales_locale_parent_id_unique" ON "faqs_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "services_updated_at_idx" ON "services" USING btree ("updated_at");
  CREATE INDEX "services_created_at_idx" ON "services" USING btree ("created_at");
  CREATE UNIQUE INDEX "services_locales_locale_parent_id_unique" ON "services_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "testimonials_updated_at_idx" ON "testimonials" USING btree ("updated_at");
  CREATE INDEX "testimonials_created_at_idx" ON "testimonials" USING btree ("created_at");
  CREATE UNIQUE INDEX "testimonials_locales_locale_parent_id_unique" ON "testimonials_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "smartphone_products_image_idx" ON "smartphone_products" USING btree ("image_id");
  CREATE INDEX "smartphone_products_updated_at_idx" ON "smartphone_products" USING btree ("updated_at");
  CREATE INDEX "smartphone_products_created_at_idx" ON "smartphone_products" USING btree ("created_at");
  CREATE UNIQUE INDEX "smartphone_products_locales_locale_parent_id_unique" ON "smartphone_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "blog_posts_image_idx" ON "blog_posts" USING btree ("image_id");
  CREATE INDEX "blog_posts_updated_at_idx" ON "blog_posts" USING btree ("updated_at");
  CREATE INDEX "blog_posts_created_at_idx" ON "blog_posts" USING btree ("created_at");
  CREATE UNIQUE INDEX "blog_posts_slug_idx" ON "blog_posts_locales" USING btree ("slug","_locale");
  CREATE UNIQUE INDEX "blog_posts_locales_locale_parent_id_unique" ON "blog_posts_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "financing_pages_why_us_cards_order_idx" ON "financing_pages_why_us_cards" USING btree ("_order");
  CREATE INDEX "financing_pages_why_us_cards_parent_id_idx" ON "financing_pages_why_us_cards" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "financing_pages_why_us_cards_locales_locale_parent_id_unique" ON "financing_pages_why_us_cards_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "financing_pages_lineup_products_order_idx" ON "financing_pages_lineup_products" USING btree ("_order");
  CREATE INDEX "financing_pages_lineup_products_parent_id_idx" ON "financing_pages_lineup_products" USING btree ("_parent_id");
  CREATE INDEX "financing_pages_lineup_products_image_idx" ON "financing_pages_lineup_products" USING btree ("image_id");
  CREATE UNIQUE INDEX "financing_pages_lineup_products_locales_locale_parent_id_uni" ON "financing_pages_lineup_products_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "financing_pages_eligibility_rows_order_idx" ON "financing_pages_eligibility_rows" USING btree ("_order");
  CREATE INDEX "financing_pages_eligibility_rows_parent_id_idx" ON "financing_pages_eligibility_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "financing_pages_eligibility_rows_locales_locale_parent_id_un" ON "financing_pages_eligibility_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "financing_pages_faq_order_idx" ON "financing_pages_faq" USING btree ("_order");
  CREATE INDEX "financing_pages_faq_parent_id_idx" ON "financing_pages_faq" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "financing_pages_faq_locales_locale_parent_id_unique" ON "financing_pages_faq_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "financing_pages_slug_idx" ON "financing_pages" USING btree ("slug");
  CREATE INDEX "financing_pages_hero_hero_background_image_idx" ON "financing_pages" USING btree ("hero_background_image_id");
  CREATE INDEX "financing_pages_updated_at_idx" ON "financing_pages" USING btree ("updated_at");
  CREATE INDEX "financing_pages_created_at_idx" ON "financing_pages" USING btree ("created_at");
  CREATE UNIQUE INDEX "financing_pages_locales_locale_parent_id_unique" ON "financing_pages_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "payload_kv_key_idx" ON "payload_kv" USING btree ("key");
  CREATE INDEX "payload_locked_documents_global_slug_idx" ON "payload_locked_documents" USING btree ("global_slug");
  CREATE INDEX "payload_locked_documents_updated_at_idx" ON "payload_locked_documents" USING btree ("updated_at");
  CREATE INDEX "payload_locked_documents_created_at_idx" ON "payload_locked_documents" USING btree ("created_at");
  CREATE INDEX "payload_locked_documents_rels_order_idx" ON "payload_locked_documents_rels" USING btree ("order");
  CREATE INDEX "payload_locked_documents_rels_parent_idx" ON "payload_locked_documents_rels" USING btree ("parent_id");
  CREATE INDEX "payload_locked_documents_rels_path_idx" ON "payload_locked_documents_rels" USING btree ("path");
  CREATE INDEX "payload_locked_documents_rels_users_id_idx" ON "payload_locked_documents_rels" USING btree ("users_id");
  CREATE INDEX "payload_locked_documents_rels_media_id_idx" ON "payload_locked_documents_rels" USING btree ("media_id");
  CREATE INDEX "payload_locked_documents_rels_hero_banners_id_idx" ON "payload_locked_documents_rels" USING btree ("hero_banners_id");
  CREATE INDEX "payload_locked_documents_rels_faqs_id_idx" ON "payload_locked_documents_rels" USING btree ("faqs_id");
  CREATE INDEX "payload_locked_documents_rels_services_id_idx" ON "payload_locked_documents_rels" USING btree ("services_id");
  CREATE INDEX "payload_locked_documents_rels_testimonials_id_idx" ON "payload_locked_documents_rels" USING btree ("testimonials_id");
  CREATE INDEX "payload_locked_documents_rels_smartphone_products_id_idx" ON "payload_locked_documents_rels" USING btree ("smartphone_products_id");
  CREATE INDEX "payload_locked_documents_rels_blog_posts_id_idx" ON "payload_locked_documents_rels" USING btree ("blog_posts_id");
  CREATE INDEX "payload_locked_documents_rels_financing_pages_id_idx" ON "payload_locked_documents_rels" USING btree ("financing_pages_id");
  CREATE INDEX "payload_preferences_key_idx" ON "payload_preferences" USING btree ("key");
  CREATE INDEX "payload_preferences_updated_at_idx" ON "payload_preferences" USING btree ("updated_at");
  CREATE INDEX "payload_preferences_created_at_idx" ON "payload_preferences" USING btree ("created_at");
  CREATE INDEX "payload_preferences_rels_order_idx" ON "payload_preferences_rels" USING btree ("order");
  CREATE INDEX "payload_preferences_rels_parent_idx" ON "payload_preferences_rels" USING btree ("parent_id");
  CREATE INDEX "payload_preferences_rels_path_idx" ON "payload_preferences_rels" USING btree ("path");
  CREATE INDEX "payload_preferences_rels_users_id_idx" ON "payload_preferences_rels" USING btree ("users_id");
  CREATE INDEX "payload_migrations_updated_at_idx" ON "payload_migrations" USING btree ("updated_at");
  CREATE INDEX "payload_migrations_created_at_idx" ON "payload_migrations" USING btree ("created_at");
  CREATE UNIQUE INDEX "site_settings_locales_locale_parent_id_unique" ON "site_settings_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_impact_motorcycle_stats_order_idx" ON "home_impact_motorcycle_stats" USING btree ("_order");
  CREATE INDEX "home_impact_motorcycle_stats_parent_id_idx" ON "home_impact_motorcycle_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_impact_motorcycle_stats_locales_locale_parent_id_unique" ON "home_impact_motorcycle_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_impact_smartphone_stats_order_idx" ON "home_impact_smartphone_stats" USING btree ("_order");
  CREATE INDEX "home_impact_smartphone_stats_parent_id_idx" ON "home_impact_smartphone_stats" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "home_impact_smartphone_stats_locales_locale_parent_id_unique" ON "home_impact_smartphone_stats_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "home_impact_motorcycle_plate_motorcycle_plate_image_idx" ON "home_impact" USING btree ("motorcycle_plate_image_id");
  CREATE INDEX "home_impact_smartphone_plate_smartphone_plate_image_idx" ON "home_impact" USING btree ("smartphone_plate_image_id");
  CREATE UNIQUE INDEX "home_impact_locales_locale_parent_id_unique" ON "home_impact_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "about_partner_logo_idx" ON "about_partner" USING btree ("logo_id");
  CREATE UNIQUE INDEX "about_partner_locales_locale_parent_id_unique" ON "about_partner_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "eligibility_motorcycle_rows_order_idx" ON "eligibility_motorcycle_rows" USING btree ("_order");
  CREATE INDEX "eligibility_motorcycle_rows_parent_id_idx" ON "eligibility_motorcycle_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "eligibility_motorcycle_rows_locales_locale_parent_id_unique" ON "eligibility_motorcycle_rows_locales" USING btree ("_locale","_parent_id");
  CREATE INDEX "eligibility_smartphone_rows_order_idx" ON "eligibility_smartphone_rows" USING btree ("_order");
  CREATE INDEX "eligibility_smartphone_rows_parent_id_idx" ON "eligibility_smartphone_rows" USING btree ("_parent_id");
  CREATE UNIQUE INDEX "eligibility_smartphone_rows_locales_locale_parent_id_unique" ON "eligibility_smartphone_rows_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "eligibility_locales_locale_parent_id_unique" ON "eligibility_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "terms_locales_locale_parent_id_unique" ON "terms_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "privacy_locales_locale_parent_id_unique" ON "privacy_locales" USING btree ("_locale","_parent_id");
  CREATE UNIQUE INDEX "apply_settings_locales_locale_parent_id_unique" ON "apply_settings_locales" USING btree ("_locale","_parent_id");`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   DROP TABLE "users_sessions" CASCADE;
  DROP TABLE "users" CASCADE;
  DROP TABLE "media" CASCADE;
  DROP TABLE "hero_banners" CASCADE;
  DROP TABLE "hero_banners_locales" CASCADE;
  DROP TABLE "faqs" CASCADE;
  DROP TABLE "faqs_locales" CASCADE;
  DROP TABLE "services" CASCADE;
  DROP TABLE "services_locales" CASCADE;
  DROP TABLE "testimonials" CASCADE;
  DROP TABLE "testimonials_locales" CASCADE;
  DROP TABLE "smartphone_products" CASCADE;
  DROP TABLE "smartphone_products_locales" CASCADE;
  DROP TABLE "blog_posts" CASCADE;
  DROP TABLE "blog_posts_locales" CASCADE;
  DROP TABLE "financing_pages_why_us_cards" CASCADE;
  DROP TABLE "financing_pages_why_us_cards_locales" CASCADE;
  DROP TABLE "financing_pages_lineup_products" CASCADE;
  DROP TABLE "financing_pages_lineup_products_locales" CASCADE;
  DROP TABLE "financing_pages_eligibility_rows" CASCADE;
  DROP TABLE "financing_pages_eligibility_rows_locales" CASCADE;
  DROP TABLE "financing_pages_faq" CASCADE;
  DROP TABLE "financing_pages_faq_locales" CASCADE;
  DROP TABLE "financing_pages" CASCADE;
  DROP TABLE "financing_pages_locales" CASCADE;
  DROP TABLE "payload_kv" CASCADE;
  DROP TABLE "payload_locked_documents" CASCADE;
  DROP TABLE "payload_locked_documents_rels" CASCADE;
  DROP TABLE "payload_preferences" CASCADE;
  DROP TABLE "payload_preferences_rels" CASCADE;
  DROP TABLE "payload_migrations" CASCADE;
  DROP TABLE "site_settings" CASCADE;
  DROP TABLE "site_settings_locales" CASCADE;
  DROP TABLE "home_impact_motorcycle_stats" CASCADE;
  DROP TABLE "home_impact_motorcycle_stats_locales" CASCADE;
  DROP TABLE "home_impact_smartphone_stats" CASCADE;
  DROP TABLE "home_impact_smartphone_stats_locales" CASCADE;
  DROP TABLE "home_impact" CASCADE;
  DROP TABLE "home_impact_locales" CASCADE;
  DROP TABLE "about_partner" CASCADE;
  DROP TABLE "about_partner_locales" CASCADE;
  DROP TABLE "eligibility_motorcycle_rows" CASCADE;
  DROP TABLE "eligibility_motorcycle_rows_locales" CASCADE;
  DROP TABLE "eligibility_smartphone_rows" CASCADE;
  DROP TABLE "eligibility_smartphone_rows_locales" CASCADE;
  DROP TABLE "eligibility" CASCADE;
  DROP TABLE "eligibility_locales" CASCADE;
  DROP TABLE "terms" CASCADE;
  DROP TABLE "terms_locales" CASCADE;
  DROP TABLE "privacy" CASCADE;
  DROP TABLE "privacy_locales" CASCADE;
  DROP TABLE "apply_settings" CASCADE;
  DROP TABLE "apply_settings_locales" CASCADE;
  DROP TYPE "public"."_locales";
  DROP TYPE "public"."enum_hero_banners_accent";
  DROP TYPE "public"."enum_faqs_category";
  DROP TYPE "public"."enum_financing_pages_why_us_cards_icon";
  DROP TYPE "public"."enum_financing_pages_eligibility_rows_icon";
  DROP TYPE "public"."enum_financing_pages_hero_accent";
  DROP TYPE "public"."enum_home_impact_motorcycle_stats_style";
  DROP TYPE "public"."enum_home_impact_motorcycle_stats_icon";
  DROP TYPE "public"."enum_home_impact_smartphone_stats_style";
  DROP TYPE "public"."enum_home_impact_smartphone_stats_icon";
  DROP TYPE "public"."enum_eligibility_motorcycle_rows_icon";
  DROP TYPE "public"."enum_eligibility_smartphone_rows_icon";`)
}
