-- Create saved_searches table
CREATE TABLE IF NOT EXISTS "saved_searches" (
	"id" text PRIMARY KEY NOT NULL,
	"user_id" text NOT NULL,
	"name" text NOT NULL,
	"filters_json" text NOT NULL,
	"notification_frequency" text DEFAULT 'disabled' NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL
);
--> Statement-break 0
-- Create index for saved_searches_user_id_idx
CREATE INDEX IF NOT EXISTS "saved_searches_user_id_idx" ON "saved_searches" ("user_id");
--> Statement-break 0
DO $$ BEGIN
 ALTER TABLE "saved_searches" ADD CONSTRAINT "saved_searches_user_id_users_id_fk" FOREIGN KEY ("user_id") REFERENCES "public"."users"("id") ON DELETE cascade ON UPDATE no action;
EXCEPTION
 WHEN duplicate_object THEN null;
END $$;
