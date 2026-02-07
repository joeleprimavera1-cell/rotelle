-- Create feedbacks table
CREATE TABLE IF NOT EXISTS "feedbacks" (
	"id" text PRIMARY KEY NOT NULL,
	"from_user_id" text NOT NULL,
	"to_user_id" text NOT NULL,
	"listing_id" text,
	"rating" integer NOT NULL,
	"comment" text,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "feedbacks_to_user_id_idx" ON "feedbacks" ("to_user_id");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "feedbacks_rating_idx" ON "feedbacks" ("rating");--> statement-breakpoint
CREATE INDEX IF NOT EXISTS "feedbacks_from_user_listing_unique" ON "feedbacks" ("from_user_id", "listing_id");--> statement-breakpoint
DO $$ BEGIN
	ALTER TABLE "feedbacks" ADD CONSTRAINT "feedbacks_from_user_id_users_id_fk" FOREIGN KEY ("from_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
	ALTER TABLE "feedbacks" ADD CONSTRAINT "feedbacks_to_user_id_users_id_fk" FOREIGN KEY ("to_user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;
--> statement-breakpoint
DO $$ BEGIN
	ALTER TABLE "feedbacks" ADD CONSTRAINT "feedbacks_listing_id_listings_id_fk" FOREIGN KEY ("listing_id") REFERENCES "public"."listings"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
	WHEN duplicate_object THEN null;
END $$;
