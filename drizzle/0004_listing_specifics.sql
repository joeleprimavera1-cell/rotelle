-- Create listing_specifics table
CREATE TABLE IF NOT EXISTS "listing_specifics" (
	"id" text PRIMARY KEY NOT NULL,
	"listing_id" text NOT NULL,
	"size" text,
	"brand" text,
	"level" text,
	"purchase_year" integer,
	"km_driven" integer,
	"youtube_url" text
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "listing_specifics_listing_id_idx" ON "listing_specifics" ("listing_id");--> statement-breakpoint
DO $$ BEGIN
	ALTER TABLE "listing_specifics" ADD CONSTRAINT "listing_specifics_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;
