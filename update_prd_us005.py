import json
from pathlib import Path

prd_path = Path('.claude/ralph/prd.json')
with open(prd_path, 'r', encoding='utf-8') as f:
    prd = json.load(f)

# Update US-001 through US-005 as completed
completed_stories = {
    'US-001': 'Next.js 14 project created with TypeScript, Tailwind CSS, ESLint, and Jest. Folder structure established with app/, components/, lib/, types/. Environment variables template created. Basic homepage with Rotella.com branding implemented.',
    'US-002': 'Drizzle ORM configured with PostgreSQL. Database connection set up using postgres.js client. Migration system configured with Drizzle Kit. Initial migration created. Database utilities in place.',
    'US-003': 'Users table created with id, email, password_hash, name, nickname, bio, avatar_url, region, province, city, email_verified, phone, phone_verified, created_at columns. Unique constraint on email. Migration 0001_users.sql created.',
    'US-004': 'Categories table created with hierarchical structure using parent_id. Added 9 main skating disciplines with Italian slugs and emoji icons. Created 61 subcategories total (7 for each of the first 8 disciplines, 5 for Ghiaccio). Migration 0002_categories.sql created with all seed data.',
    'US-005': 'Listings table created with all required columns: id, user_id, title, description, category_id, subcategory_id, condition, price, price_negotiable, is_free, region, province, city, slug, status, views_count, sold_at, promoted_until, gallery_active, urgent_active, created_at, updated_at. Foreign keys added to users (cascade delete) and categories (restrict). Indexes created on status, created_at, category_id, promoted_until, and slug. Migration 0003_listings.sql created. Added TypeScript types for ListingCondition and ListingStatus enums. Relations established between users, categories, and listings.'
}

for us in prd['userStories']:
    if us['id'] in completed_stories:
        us['passes'] = True
        us['notes'] = completed_stories[us['id']]

with open(prd_path, 'w', encoding='utf-8') as f:
    json.dump(prd, f, indent=2, ensure_ascii=False)

print('PRD updated successfully: US-001 through US-005 marked as completed')
