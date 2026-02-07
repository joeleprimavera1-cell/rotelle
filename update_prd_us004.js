const fs = require('fs');
const path = require('path');

const prdPath = path.join(__dirname, '.claude', 'ralph', 'prd.json');
const prd = JSON.parse(fs.readFileSync(prdPath, 'utf8'));

// Find and update US-004
const us004 = prd.userStories.find(us => us.id === 'US-004');
if (us004) {
  us004.passes = true;
  us004.notes = 'Created categories table with hierarchical structure using parent_id. Added 9 main skating disciplines with Italian slugs and emoji icons. Created 61 subcategories total (7 for each of the first 8 disciplines, 5 for Ghiaccio). Migration file 0002_categories.sql created with all seed data. Schema updated with categories table and self-referential relations. Seed file created at src/db/seed.ts for easy reference.';
}

fs.writeFileSync(prdPath, JSON.stringify(prd, null, 2));
console.log('PRD updated successfully: US-004 marked as completed');
