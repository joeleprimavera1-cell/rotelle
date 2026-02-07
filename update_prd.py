import json

# Read the PRD file
with open('.claude/ralph/prd.json', 'r', encoding='utf-8') as f:
    prd = json.load(f)

# Update US-001 to mark as completed
for story in prd['userStories']:
    if story['id'] == 'US-001':
        story['passes'] = True
        story['notes'] = 'Completed on 2025-02-07. All files created according to specification.'
    elif story['id'] == 'US-002':
        story['passes'] = True
        story['notes'] = 'Completed on 2025-02-07. Drizzle ORM and PostgreSQL configured with migration system.'

# Write back to file
with open('.claude/ralph/prd.json', 'w', encoding='utf-8') as f:
    json.dump(prd, f, indent=2, ensure_ascii=False)

print("PRD updated successfully")
