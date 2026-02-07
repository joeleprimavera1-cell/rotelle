import json
from pathlib import Path

prd_path = Path('.claude/ralph/prd.json')
with open(prd_path, 'r', encoding='utf-8') as f:
    prd = json.load(f)

# Find and update US-004
for us in prd['userStories']:
    if us['id'] == 'US-004':
        us['passes'] = True
        us['notes'] = 'Created categories table with hierarchical structure using parent_id. Added 9 main skating disciplines with Italian slugs and emoji icons. Created 61 subcategories total (7 for each of the first 8 disciplines, 5 for Ghiaccio). Migration file 0002_categories.sql created with all seed data. Schema updated with categories table and self-referential relations. Seed file created at src/db/seed.ts for easy reference.'
        break

with open(prd_path, 'w', encoding='utf-8') as f:
    json.dump(prd, f, indent=2, ensure_ascii=False)

print('PRD updated successfully: US-004 marked as completed')
