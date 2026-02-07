-- Create listings table
CREATE TABLE IF NOT EXISTS "listings" (
    "id" text PRIMARY KEY,
    "user_id" text NOT NULL REFERENCES "users"("id") ON DELETE CASCADE,
    "title" text NOT NULL,
    "description" text NOT NULL,
    "category_id" text NOT NULL REFERENCES "categories"("id") ON DELETE RESTRICT,
    "subcategory_id" text REFERENCES "categories"("id") ON DELETE RESTRICT,
    "condition" text NOT NULL,
    "price" numeric(10,2),
    "price_negotiable" boolean DEFAULT false NOT NULL,
    "is_free" boolean DEFAULT false NOT NULL,
    "region" text,
    "province" text,
    "city" text,
    "slug" text NOT NULL UNIQUE,
    "status" text DEFAULT 'pending_moderation' NOT NULL,
    "views_count" integer DEFAULT 0 NOT NULL,
    "sold_at" timestamp,
    "promoted_until" timestamp,
    "gallery_active" boolean DEFAULT false NOT NULL,
    "urgent_active" boolean DEFAULT false NOT NULL,
    "created_at" timestamp DEFAULT now() NOT NULL,
    "updated_at" timestamp DEFAULT now() NOT NULL
);

-- Create indexes for listings table
CREATE INDEX IF NOT EXISTS "listings_status_idx" ON "listings" ("status");
CREATE INDEX IF NOT EXISTS "listings_created_at_idx" ON "listings" ("created_at");
CREATE INDEX IF NOT EXISTS "listings_category_id_idx" ON "listings" ("category_id");
CREATE INDEX IF NOT EXISTS "listings_promoted_until_idx" ON "listings" ("promoted_until");
CREATE INDEX IF NOT EXISTS "listings_slug_idx" ON "listings" ("slug");
