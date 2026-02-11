require('dotenv').config();
const fs = require('fs');
const { Client } = require('pg');

const dbUrl = process.env.DATABASE_URL;
console.log('DATABASE_URL:', dbUrl ? dbUrl.substring(0, 50) + '...' : 'undefined');

const client = new Client({
  connectionString: dbUrl,
  // Opzioni per pgbouncer
  statement_timeout: 30000,
  query_timeout: 30000,
  connectionTimeoutMillis: 10000
});

async function executeSqlFile() {
  const sql = fs.readFileSync('prisma/migration.sql', 'utf8');
  
  // Rimuovi i commenti che iniziano con --
  const cleanedSql = sql.split('\n')
    .filter(line => !line.trim().startsWith('--'))
    .join('\n');
  
  // Dividi per punto e virgola, ma mantieni gli statement completi
  const statements = cleanedSql
    .split(';')
    .map(s => s.trim())
    .filter(s => s.length > 0);
  
  await client.connect();
  console.log(`✓ Connesso al database`);
  console.log(`\nEseguo ${statements.length} statement SQL...\n`);
  
  for (let i = 0; i < statements.length; i++) {
    const stmt = statements[i];
    try {
      await client.query(stmt);
      console.log(`${i + 1}/${statements.length}: ✓ Eseguito`);
    } catch (err) {
      console.error(`${i + 1}/${statements.length}: ✗ Errore: ${err.message}`);
      console.error(`   Statement: ${stmt.substring(0, 100)}...`);
    }
  }
  
  console.log('\n✓ Operazione completata');
  await client.end();
}

executeSqlFile().catch(console.error);