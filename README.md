# Rotella.com - Marketplace del Pattinaggio

Marketplace verticale specializzato per la compravendita di attrezzatura di pattinaggio in tutte le sue discipline.

## 🚀 Stack Tecnologico

- **Framework**: Next.js 16 (App Router, Turbopack)
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL con Prisma 7
- **Styling**: Tailwind CSS v4
- **UI Components**: shadcn/ui
- **Authentication**: NextAuth v5
- **Form Validation**: Zod + React Hook Form
- **Email**: Nodemailer

## 📋 Prerequisiti

- Node.js 18+
- PostgreSQL database
- SMTP server (per invio email)

## 🛠️ Setup Progetto

### 1. Installa le dipendenze

```bash
npm install
```

### 2. Configura le variabili d'ambiente

Copia il file `.env.example` in `.env` e configura:

```bash
cp .env.example .env
```

Modifica `.env` con i tuoi valori:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/rotella"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
SMTP_HOST="smtp.example.com"
SMTP_PORT="587"
SMTP_USER="your-email"
SMTP_PASSWORD="your-password"
```

### 3. Setup Database

```bash
# Genera il Prisma Client
npx prisma generate

# Esegui le migrazioni (quando disponibili)
npx prisma migrate dev

# Oppure usa Prisma Studio per esplorare il DB
npx prisma studio
```

### 4. Avvia il server di sviluppo

```bash
npm run dev
```

Apri [http://localhost:3000](http://localhost:3000) nel browser.

## 📚 Funzionalità Implementate

### ✅ US-001: Registrazione Utente con Email

- Form registrazione con validazione (email, password, nome)
- Password requirements: minimo 8 caratteri, maiuscola, minuscola, numero
- Email di verifica con token temporaneo (24h)
- Account non attivo fino a verifica email completata
- Login con email+password
- Flow recupero password
- TypeScript type-safe
- Lint passing

## 🏗️ Struttura Database

Il database schema include tutti i modelli necessari per il marketplace:

- **User**: Utenti privati e negozi con sistema di verifica
- **Listing**: Annunci con supporto per 9 discipline di pattinaggio
- **Review**: Sistema di feedback e reputazione
- **Conversation/Message**: Messaggistica interna
- **Favorite**: Annunci salvati
- **SavedSearch**: Ricerche salvate con notifiche
- **Promotion**: Sistema di promozioni a pagamento
- **Report**: Segnalazioni per moderazione

## 🎯 Prossimi Step

Implementare le prossime user stories dal PRD:

- US-002: Login social (Google, Facebook, Apple)
- US-003: Verifica telefono opzionale
- US-004: Profilo utente base
- US-005: Sistema feedback e reputazione
- US-006: Inserimento annuncio base
- ...

## 📝 Script Disponibili

```bash
npm run dev      # Avvia sviluppo
npm run build    # Build produzione
npm run start    # Avvia produzione
npm run lint     # Esegui linting
```

## 📄 Licenza

ISC
