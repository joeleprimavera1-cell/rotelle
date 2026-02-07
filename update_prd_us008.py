#!/usr/bin/env python3
"""
Update PRD with US-008 completion status.
"""
import json

prd_file = ".claude/ralph/prd.json"
output_file = "prd_us008_updated.json"

# Read the PRD
with open(prd_file, 'r', encoding='utf-8') as f:
    prd = json.load(f)

# Update US-008
for story in prd['userStories']:
    if story['id'] == 'US-008':
        story['passes'] = True
        story['notes'] = "Created messages table schema with all required columns. Added foreign keys to users (sender_id, receiver_id with cascade delete) and listings (listing_id with cascade delete). Added indexes on receiver_id, read_at, and created_at for efficient queries. Migration files generated at drizzle/0006_messages.sql and drizzle/meta/0006.json. Relations established between messages, users, and listings."

# Write updated PRD
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(prd, f, indent=2, ensure_ascii=False)

print(f"Updated PRD written to {output_file}")
print("US-008 has been marked as completed.")
