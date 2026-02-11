require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function verifyDatabase() {
  try {
    await prisma.$connect();
    console.log('✓ Connessione al database riuscita\n');
    
    const tables = await prisma.$queryRaw`
      SELECT table_name 
      FROM information_schema.tables 
      WHERE table_schema = 'public'
      ORDER BY table_name
    `;
    console.log('Tabelle nel database:');
    if (tables.length === 0) {
      console.log('  Nessuna tabella trovata');
    } else {
      tables.forEach(t => console.log(`  ✓ ${t.table_name}`));
    }
    
    const enums = await prisma.$queryRaw`
      SELECT typname 
      FROM pg_type 
      WHERE typtype = 'e'
      AND typname NOT LIKE '%aal_%'
      AND typname NOT LIKE 'action'
      AND typname NOT LIKE '%bucket%'
      AND typname NOT LIKE 'code_%'
      AND typname NOT LIKE '%equality%'
      AND typname NOT LIKE '%factor%'
      AND typname NOT LIKE 'oauth_%'
      AND typname NOT LIKE 'one_%'
      ORDER BY typname
    `;
    console.log('\nEnum types nel database:');
    if (enums.length === 0) {
      console.log('  Nessun enum trovato');
    } else {
      enums.forEach(e => console.log(`  ✓ ${e.typname}`));
    }
  } catch (err) {
    console.error('✗ Errore:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

verifyDatabase();