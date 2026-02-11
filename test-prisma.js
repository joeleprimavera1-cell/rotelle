require('dotenv').config();
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

async function testPrisma() {
  try {
    console.log('Test connessione Prisma Client...');
    await prisma.$connect();
    console.log('✓ Connesso al database');
    
    const userCount = await prisma.user.count();
    console.log(`✓ Utenti nel database: ${userCount}`);
    
    const productCount = await prisma.product.count();
    console.log(`✓ Prodotti nel database: ${productCount}`);
    
    console.log('\n✓ Tutti i test superati!');
  } catch (err) {
    console.error('✗ Errore:', err.message);
  } finally {
    await prisma.$disconnect();
  }
}

testPrisma();