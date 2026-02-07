const fs = require('fs');

// Read the PRD file
const prd = JSON.parse(fs.readFileSync('.claude/ralph/prd.json', 'utf8'));

// Update US-001 and US-002 to mark as completed
prd.userStories.forEach(story => {
  if (story.id === 'US-001') {
    story.passes = true;
    story.notes = 'Completed on 2025-02-07. All files created according to specification.';
  } else if (story.id === 'US-002') {
    story.passes = true;
    story.notes = 'Completed on 2025-02-07. Drizzle ORM and PostgreSQL configured with migration system.';
  }
});

// Write back to file
fs.writeFileSync('.claude/ralph/prd.json', JSON.stringify(prd, null, 2));

console.log('PRD updated successfully');
