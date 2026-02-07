-- Create favorites table
CREATE TABLE IF NOT EXISTS "favorites" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"listing_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> Statement-break 0
-- Create index for favorites_user_listing_unique
CREATE INDEX IF NOT EXISTS "favorites_user_listing_unique" ON "favorites" ("user_id", "listing_id");
--> Statement-break 0
-- Create index for favorites_user_id_idx
CREATE INDEX IF NOT EXISTS "favorites_user_id_idx" ON "favorites" ("user_id");
--> Statement-break 0
-- Create index for favorites_listing_id_idx
CREATE INDEX IF NOT EXISTS "favorites_listing_id_idx" ON "favorites" ("listing_id");
--> Statement-break 0
DO $$ BEGIN
 ALTER TABLE "favorites" ADD CONSTRAINT "favorites_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
--> Statement-break 0
DO $$ BEGIN
 ALTER TABLE "favorites" ADD CONSTRAINT "favorites_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
