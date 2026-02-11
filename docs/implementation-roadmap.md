# Rotella.com - Roadmap di Implementazione Step-by-Step

## Stato Attuale del Progetto

### Cosa esiste già (Frontend statico)
- **Homepage**: Hero, griglia categorie, trust section, prodotti in evidenza, app promo
- **Marketplace**: Sidebar filtri (statici, non funzionanti), griglia prodotti, paginazione statica
- **Product Detail**: Galleria foto, info prodotto, card venditore, protezione acquisti
- **Auth**: Login, Registrazione, Recupero password (UI + AuthContext con localStorage)
- **Post annuncio**: Wizard inserimento (statico)
- **Profilo utente**: Pagina profilo (statica)
- **Community**: Feed community (statico)
- **Dashboard**: Placeholder
- **Componenti**: Header (con search bar statica), Footer, ProductCard
- **Dati**: Mock data in `lib/constants.ts`, tipi in `lib/types.ts`

### Cosa NON funziona ancora
- Filtri marketplace non collegati ai dati
- Ricerca non funzionante
- Nessuna interazione reale (preferiti, messaggi, feedback)
- Post annuncio non salva nulla
- Nessun backend/database
- Nessun upload immagini reale
- Paginazione statica

---

## FASE 1: FRONTEND FUNZIONALE (Mock Data)
> Obiettivo: rendere TUTTA la UI interattiva e funzionante con dati mock e stato locale (localStorage/Context). Nessun backend necessario.

---

### Step 1.1 — Dati Mock Completi e Tipi Robusti
**Priorità:** Critica | **Effort:** Medio

Espandere `lib/types.ts` e `lib/constants.ts` per supportare tutte le feature successive.

**Cosa fare:**
- [x] Aggiungere a `Product`: `subcategory`, `level`, `yearPurchased`, `kmDriven`, `youtubeUrl`, `images[]` (array multi-foto), `views`, `status` (attivo/venduto/archiviato), `shippingAvailable`, `negotiable`, `isGift`
- [x] Aggiungere tipo `Message` con: `id`, `senderId`, `receiverId`, `productId`, `text`, `images[]`, `createdAt`, `read`
- [x] Aggiungere tipo `Conversation` con: `id`, `participants[]`, `productId`, `lastMessage`, `updatedAt`, `unreadCount`
- [x] Aggiungere tipo `Review` con: `id`, `fromUserId`, `toUserId`, `productId`, `rating` (1-5), `comment`, `createdAt`
- [x] Aggiungere tipo `SavedSearch` con: `id`, `name`, `filters`, `createdAt`, `notificationFrequency`
- [x] Aggiungere a `User`: `favorites[]`, `savedSearches[]`, `activeListings`, `soldListings`, `archivedListings`
- [x] Aggiungere tipo `Notification` con: `id`, `type`, `title`, `message`, `read`, `createdAt`, `link`
- [x] Creare mappa `SUBCATEGORIES` per ogni categoria (es: Artistico → Pattini completi, Stivaletti, Telai, Ruote, Accessori)
- [x] Creare lista `BRANDS` per marca precompilata (Risport, Edea, Roll-Line, Bont, Rollerblade, ecc.)
- [x] Creare lista `ITALIAN_REGIONS` con province e comuni principali
- [x] Espandere `MOCK_PRODUCTS` a 20-30 prodotti (varietà di categorie, condizioni, prezzi)
- [x] Espandere `MOCK_USERS` a 5-6 utenti
- [x] Aggiungere `MOCK_REVIEWS`, `MOCK_CONVERSATIONS`, `MOCK_NOTIFICATIONS`

**File coinvolti:** `lib/types.ts`, `lib/constants.ts`

---

### Step 1.2 — Marketplace Funzionale (Filtri + Ricerca + Ordinamento)
**Priorità:** Critica | **Effort:** Alto | **US:** US-009, US-010, US-011, US-012

Rendere il marketplace completamente interattivo con filtri, ricerca e ordinamento.

**Cosa fare:**
- [x] Convertire `/marketplace` in client component
- [x] Implementare filtro per categoria con highlight attivo
- [x] Implementare filtro per sottocategoria (dinamico in base alla categoria selezionata)
- [x] Implementare filtro prezzo min/max con slider funzionante
- [x] Implementare filtro condizione (multi-select con checkbox)
- [x] Implementare filtro località (select regione/provincia)
- [x] Implementare filtro taglia
- [x] Implementare filtro marca (multi-select con ricerca)
- [x] Implementare toggle "Solo con spedizione"
- [x] Implementare barra di ricerca full-text (filtra su titolo + descrizione)
- [x] Implementare ordinamento: Più recenti, Prezzo crescente, Prezzo decrescente
- [x] Implementare toggle vista griglia/lista con preferenza in localStorage
- [x] Implementare vista lista compatta (riga con foto piccola)
- [x] Sincronizzare filtri con URL query params (`?category=artistic&minPrice=50&sort=price_asc`)
- [x] Implementare paginazione funzionante (8-12 prodotti per pagina)
- [x] Mostrare conteggio risultati filtrati ("23 risultati trovati")
- [x] Mostrare count per ogni opzione filtro
- [x] Aggiungere bottone "Reset filtri"
- [x] Responsiveness: filtri in drawer/modal su mobile

**File coinvolti:** `app/marketplace/page.tsx`, nuovi componenti in `components/marketplace/`

---

### Step 1.3 — Ricerca nell'Header
**Priorità:** Alta | **Effort:** Medio | **US:** US-009

Rendere la barra di ricerca nell'header funzionante con navigazione al marketplace.

**Cosa fare:**
- [x] Al submit, navigare a `/marketplace?q=termine_ricerca`
- [x] Autocomplete dropdown durante la digitazione (suggerimenti da titoli prodotti mock)
- [x] Mostrare ricerche recenti (salvate in localStorage, max 5)
- [x] Suggerimenti categorie correlate nella dropdown
- [x] Versione mobile della ricerca (icona search → expands)
- [x] Collegare la ricerca hero della homepage allo stesso flow

**File coinvolti:** `components/Header.tsx`, nuovo `components/SearchBar.tsx`

---

### Step 1.4 — Dettaglio Annuncio Completo
**Priorità:** Alta | **Effort:** Medio | **US:** US-013

Arricchire la pagina dettaglio annuncio con tutti i campi e interazioni.

**Cosa fare:**
- [x] Galleria foto con navigazione frecce e dots indicator
- [x] Mostrare tutti i campi specifici: taglia, marca, livello, anno, km
- [x] Badge condizione colorato (verde=Nuovo, blu=Come nuovo, giallo=Buono, grigio=Accettabile)
- [x] Mostrare data pubblicazione e numero visualizzazioni
- [x] Sezione località con mappa statica (immagine placeholder)
- [x] Breadcrumb funzionante: Home > Categoria > Sottocategoria > Annuncio
- [x] Sezione "Annunci simili" in basso (stessa categoria/marca)
- [x] Pulsante "Salva nei preferiti" funzionante
- [x] Pulsante "Segnala annuncio" con modal
- [x] Pulsante "Condividi" (copia link)
- [x] Embed YouTube se `youtubeUrl` presente
- [x] Galleria foto swipeable su mobile

**File coinvolti:** `app/product/[id]/page.tsx`, componenti galleria

---

### Step 1.5 — Sistema Preferiti
**Priorità:** Alta | **Effort:** Basso | **US:** US-015

Implementare salvataggio preferiti con localStorage.

**Cosa fare:**
- [x] Creare `context/FavoritesContext.tsx` con gestione stato (localStorage)
- [x] Icona cuore toggle in `ProductCard` e pagina dettaglio
- [x] Animazione al click (scale + color transition)
- [x] Pagina `/dashboard/preferiti` con lista preferiti
- [x] Miniatura, titolo, prezzo, data salvataggio per ogni preferito
- [x] Rimuovi dai preferiti con conferma
- [x] Counter preferiti nell'header (badge numero)

**File coinvolti:** `context/FavoritesContext.tsx`, `components/ProductCard.tsx`, `app/product/[id]/page.tsx`, nuova pagina preferiti

---

### Step 1.6 — Post Annuncio Funzionante
**Priorità:** Alta | **Effort:** Alto | **US:** US-006, US-007

Rendere il wizard di inserimento annuncio completamente funzionante (salva in stato locale).

**Cosa fare:**
- [x] Form multi-step (Step 1: Categoria → Step 2: Dettagli → Step 3: Foto → Step 4: Anteprima)
- [x] Step 1: Select categoria (9 discipline) con icone → sottocategoria dinamica
- [x] Step 2: Titolo (max 50 char con counter), Descrizione (30-2000 char con counter), Condizione (select), Prezzo (EUR) con toggle "Trattabile" e "Regalo", Località (autocompletamento regione/provincia/comune)
- [x] Step 2b: Campi specifici opzionali: Taglia EU, Marca (lista precompilata + "Altro"), Livello, Anno acquisto, Km percorsi, URL YouTube
- [x] Step 3: Upload foto (drag-and-drop area), ordinamento foto con drag, rimuovi foto, preview embed YouTube
- [x] Step 4: Anteprima completa dell'annuncio (come apparirà)
- [x] Validazione real-time per ogni campo
- [x] Progress bar per gli step
- [x] Salvataggio annuncio in localStorage (aggiunto a lista prodotti mock)
- [x] Redirect a pagina dettaglio dopo pubblicazione
- [x] Salvataggio bozza automatico

**File coinvolti:** `app/post/page.tsx`, nuovi componenti in `components/post/`

---

### Step 1.7 — Profilo Utente Completo
**Priorità:** Alta | **Effort:** Medio | **US:** US-004

Arricchire la pagina profilo con tutte le info e statistiche.

**Cosa fare:**
- [x] Layout profilo: avatar grande, nome, bio, località, data iscrizione
- [x] Badge: "Email verificata", "Telefono verificato", "Venditore Top"
- [x] Statistiche: annunci attivi, venduti, feedback ricevuti
- [x] Rating con stelle e percentuale feedback positivi
- [x] Tab "Annunci" (lista annunci del venditore)
- [x] Tab "Recensioni" (lista feedback ricevuti)
- [x] Se è il proprio profilo: pulsante "Modifica profilo"
- [x] Modal modifica profilo: nome, bio, località, avatar
- [x] Responsive: layout adattato per mobile

**File coinvolti:** `app/profile/[id]/page.tsx`, componenti profilo

---

### Step 1.8 — Dashboard Utente
**Priorità:** Media | **Effort:** Medio | **US:** US-017, US-008

Implementare la dashboard con riepilogo attività.

**Cosa fare:**
- [x] Layout dashboard con sidebar navigazione (o tabs su mobile)
- [x] Sezione "I miei annunci" con tabs: Attivi, Venduti, Archiviati
- [x] Azioni per annuncio: Modifica, Segna come venduto, Archivia, Elimina, Rilancia
- [x] Sezione "Preferiti" (collegata al FavoritesContext)
- [x] Sezione "Messaggi" (lista conversazioni)
- [x] Sezione "Profilo" (modifica dati personali)
- [x] Riepilogo in homepage dashboard: contatori annunci, messaggi non letti, feedback
- [x] Link rapidi: "Inserisci annuncio", "I miei annunci", ecc.

**File coinvolti:** `app/dashboard/page.tsx`, nuove sotto-pagine dashboard

---

### Step 1.9 — Sistema Messaggistica (UI)
**Priorità:** Media | **Effort:** Alto | **US:** US-014

Implementare UI della chat interna (mock, senza real-time).

**Cosa fare:**
- [x] Pagina `/dashboard/messaggi` con lista conversazioni
- [x] Layout conversazione: lista sx + chat dx (o full-screen su mobile)
- [x] Anteprima conversazione: foto prodotto, nome utente, ultimo messaggio, data, badge non letto
- [x] Vista chat: bubble messages (stile WhatsApp), input messaggio, invio
- [x] Template messaggi rapidi: "È ancora disponibile?", "Accetti trattative?", "Puoi fare altre foto?"
- [x] Pulsante "Contatta venditore" in dettaglio annuncio → apre nuova conversazione
- [x] Badge contatore messaggi non letti nell'header
- [x] Stato messaggio: inviato, letto (doppia spunta)
- [x] Responsive: full-screen chat su mobile

**File coinvolti:** nuove pagine in `app/dashboard/messaggi/`, componenti chat

---

### Step 1.10 — Sistema Feedback e Recensioni (UI)
**Priorità:** Media | **Effort:** Medio | **US:** US-005

Implementare UI per lasciare e visualizzare feedback.

**Cosa fare:**
- [x] Componente "Lascia recensione" con stelle (1-5) + commento (max 500 char)
- [x] Accessibile dopo aver segnato un prodotto come "venduto" in dashboard
- [x] Pagina profilo: tab recensioni con lista feedback ricevuti
- [x] Card recensione: stelle, commento, nome e avatar di chi l'ha lasciata, data
- [x] Calcolo automatico media stelle e % positivi (4-5 stelle)
- [x] Badge "Venditore Top" se 20+ feedback e 95%+ positivi

**File coinvolti:** componenti recensioni, `app/profile/[id]/page.tsx`, dashboard

---

### Step 1.11 — Pagine Statiche Informative
**Priorità:** Bassa | **Effort:** Basso | **US:** US-027, US-029

Creare le pagine informative del sito.

**Cosa fare:**
- [x] `/come-funziona` — Come funziona (guida venditori e acquirenti, 3 step illustrati)
- [x] `/chi-siamo` — Chi siamo (missione, storia, team)
- [x] `/sicurezza` — Consigli anti-truffa
- [x] `/tariffe` — Tabella servizi a pagamento
- [x] `/contatti` — Form contatti + FAQ
- [x] `/termini` — Termini e Condizioni
- [x] `/privacy` — Privacy Policy
- [x] `/cookie` — Cookie Policy
- [x] `/guida-taglie` — Guida taglie con tabelle conversione EU/US/UK per marca
- [x] Aggiornare link nel Footer per puntare alle pagine corrette

**File coinvolti:** nuove pagine in `app/`, aggiornamento `components/Footer.tsx`

---

### Step 1.12 — Homepage Migliorata
**Priorità:** Media | **Effort:** Basso | **US:** US-025

Completare la homepage con le sezioni mancanti.

**Cosa fare:**
- [x] Sezione "In Evidenza" con 12 prodotti promozionati (filtro `isPromoted`)
- [x] Sezione "Ultimi Inseriti" con 12 prodotti recenti
- [x] Sezione "Più Cercate" con sottocategorie popolari (chip cliccabili)
- [x] Barra ricerca hero funzionante (collegata al flow di ricerca)
- [x] Contatore annunci per ogni categoria nella griglia discipline
- [x] CTA "Vendi ora" collegata a `/post` (presente, verificare)
- [x] Aggiungere sezione "Come funziona" (3 step: Registrati → Pubblica → Vendi)

**File coinvolti:** `app/page.tsx`

---

### Step 1.13 — Segnalazione Annunci
**Priorità:** Bassa | **Effort:** Basso | **US:** US-028

Implementare UI per segnalare annunci e utenti.

**Cosa fare:**
- [x] Modal "Segnala" in dettaglio annuncio
- [x] Select motivazione: Prodotto contraffatto, Contenuto offensivo, Prezzo errato, Foto irreali, Spam, Altro
- [x] Campo note aggiuntive (max 500 char)
- [x] Toast di conferma segnalazione inviata
- [x] Salvataggio segnalazione in localStorage (mock)

**File coinvolti:** componente `ReportModal`, `app/product/[id]/page.tsx`

---

### Step 1.14 — Dark Mode e Responsive Finale
**Priorità:** Media | **Effort:** Medio | **US:** US-031

Completare dark mode e responsiveness su tutte le pagine.

**Cosa fare:**
- [x] Toggle dark mode nell'header (o footer)
- [x] Verificare contrasti e colori dark mode su ogni pagina
- [x] Hamburger menu mobile nell'header con drawer navigazione
- [x] Verificare touch target ≥44x44px su tutti gli elementi interattivi
- [x] Testare e fixare layout su mobile (<640px), tablet (640-1024px), desktop (>1024px)
- [x] Filtri marketplace in bottom sheet/drawer su mobile
- [x] Galleria foto swipeable su mobile
- [x] Input numerici con `inputmode="numeric"` su mobile

**File coinvolti:** tutti i componenti, `app/globals.css`, `components/Header.tsx`

---

### Step 1.15 — SEO e Meta Tags
**Priorità:** Media | **Effort:** Basso | **US:** US-030

Ottimizzare SEO per tutte le pagine.

**Cosa fare:**
- [x] `metadata` export in ogni pagina con `title` e `description` dinamici
- [x] Open Graph tags (`og:title`, `og:description`, `og:image`, `og:url`)
- [x] `generateMetadata()` per pagine dinamiche (`/product/[id]`, `/profile/[id]`)
- [x] Schema.org markup per `Product` su annunci
- [x] Schema.org markup per `BreadcrumbList`
- [x] File `app/sitemap.ts` per sitemap XML
- [x] File `app/robots.ts` per robots.txt

**File coinvolti:** tutte le pagine, nuovi file `sitemap.ts`, `robots.ts`

---

## FASE 2: BACKEND E DATABASE
> Obiettivo: sostituire mock data e localStorage con un vero backend. Persistenza reale, autenticazione sicura, API.

---

### Step 2.1 — Setup Database e ORM
**Priorità:** Critica | **Effort:** Medio

**Cosa fare:**
- [x] Scegliere e configurare database: **PostgreSQL** (via Supabase o Neon per hosting)
- [x] Configurare **Prisma** come ORM
- [x] Definire schema Prisma completo:
  - `User` (id, email, passwordHash, name, username, avatar, bio, location, emailVerified, phoneVerified, authProvider, createdAt)
  - `Product` (id, title, description, price, condition, category, subcategory, brand, size, level, year, km, youtubeUrl, location, status, views, shippingAvailable, negotiable, isGift, isPromoted, promotionType, userId, createdAt, updatedAt)
  - `ProductImage` (id, url, order, productId)
  - `Conversation` (id, productId, createdAt, updatedAt)
  - `ConversationParticipant` (conversationId, userId)
  - `Message` (id, text, senderId, conversationId, read, createdAt)
  - `MessageImage` (id, url, messageId)
  - `Review` (id, rating, comment, fromUserId, toUserId, productId, createdAt)
  - `Favorite` (id, userId, productId, createdAt)
  - `SavedSearch` (id, name, filters JSON, notificationFrequency, userId, createdAt)
  - `Report` (id, reason, notes, reporterUserId, productId, userId, status, createdAt)
  - `Notification` (id, type, title, message, read, userId, link, createdAt)
- [ ] Generare migration iniziale (attesa credenziali Supabase valide)
- [x] Seed database con dati mock esistenti

**File coinvolti:** `prisma/schema.prisma`, `prisma/seed.ts`, `lib/prisma.ts`

---

### Step 2.2 — Autenticazione Reale
**Priorità:** Critica | **Effort:** Alto

**Cosa fare:**
- [x] Implementare autenticazione con **NextAuth.js v5** (Auth.js)
- [x] Provider email/password con bcrypt hashing
- [x] Provider Google OAuth
- [x] Provider Facebook OAuth
- [ ] Email di verifica con token (via Resend o SendGrid)
- [ ] Recupero password con token via email
- [x] Session management con JWT
- [x] Middleware Next.js per proteggere route autenticate (`/dashboard/*`, `/post`)
- [ ] Aggiornare `AuthContext` per usare sessione reale invece di localStorage
- [ ] Aggiornare Header per mostrare stato auth reale

**File coinvolti:** `lib/auth.ts`, `app/api/auth/[...nextauth]/route.ts`, middleware, pagine auth

---

### Step 2.3 — API Annunci (CRUD)
**Priorità:** Critica | **Effort:** Alto

**Cosa fare:**
- [x] `GET /api/products` — Lista prodotti con filtri, ricerca, ordinamento, paginazione
  - Query params: `q`, `category`, `subcategory`, `minPrice`, `maxPrice`, `condition`, `brand`, `size`, `level`, `location`, `shipping`, `sort`, `page`, `limit`
- [x] `GET /api/products/[id]` — Dettaglio singolo prodotto (incrementa views)
- [x] `POST /api/products` — Crea annuncio (autenticato)
- [x] `PUT /api/products/[id]` — Modifica annuncio (solo proprietario)
- [x] `DELETE /api/products/[id]` — Elimina annuncio (solo proprietario)
- [x] `PATCH /api/products/[id]/status` — Cambia stato (venduto, archiviato, attivo)
- [x] `PATCH /api/products/[id]/boost` — Rilancia annuncio (aggiorna data)
- [x] Collegare marketplace page alle API reali
- [x] Collegare dettaglio prodotto alle API reali
- [x] Collegare post annuncio alle API reali

**File coinvolti:** `app/api/products/` routes, aggiornamento pagine frontend

---

### Step 2.4 — Upload Immagini
**Priorità:** Critica | **Effort:** Medio

**Cosa fare:**
- [x] Scegliere storage: **Cloudinary** o **AWS S3** (o Supabase Storage)
- [x] `POST /api/upload` — Endpoint upload immagine (resize, compress)
- [ ] Supportare upload multiplo (fino a 10 foto per annuncio)
- [ ] Generare thumbnail automatiche
- [ ] Aggiornare form post annuncio per upload reale
- [ ] Aggiornare form modifica profilo per upload avatar
- [x] Validazione: tipo file (JPEG, PNG, WebP), dimensione max (5MB)

**File coinvolti:** `app/api/upload/route.ts`, configurazione storage, aggiornamento form

---

### Step 2.5 — API Utenti e Profili
**Priorità:** Alta | **Effort:** Medio

**Cosa fare:**
- [x] `GET /api/users/[id]` — Profilo pubblico con statistiche calcolate
- [x] `PUT /api/users/me` — Aggiorna proprio profilo (autenticato)
- [x] `GET /api/users/[id]/products` — Annunci di un utente
- [x] `GET /api/users/[id]/reviews` — Recensioni ricevute da un utente
- [x] Calcolo automatico: media rating, count feedback, % positivi, badge "Venditore Top"
- [x] Collegare pagina profilo alle API reali

**File coinvolti:** `app/api/users/` routes, aggiornamento pagina profilo

---

### Step 2.6 — API Preferiti
**Priorità:** Alta | **Effort:** Basso

**Cosa fare:**
- [x] `GET /api/favorites` — Lista preferiti dell'utente autenticato
- [x] `POST /api/favorites` — Aggiungi preferito
- [x] `DELETE /api/favorites/[productId]` — Rimuovi preferito
- [x] Migrare da localStorage a API
- [x] Aggiornare FavoritesContext per usare API

**File coinvolti:** `app/api/favorites/` routes, `context/FavoritesContext.tsx`

---

### Step 2.7 — API Messaggistica
**Priorità:** Alta | **Effort:** Alto

**Cosa fare:**
- [x] `GET /api/conversations` — Lista conversazioni dell'utente
- [x] `GET /api/conversations/[id]/messages` — Messaggi di una conversazione
- [x] `POST /api/conversations` — Crea nuova conversazione (primo messaggio a venditore)
- [x] `POST /api/conversations/[id]/messages` — Invia messaggio
- [x] `PATCH /api/conversations/[id]/read` — Segna come letti
- [x] Upload immagini in messaggi (max 3, max 2MB)
- [x] Collegare UI messaggistica alle API reali
- [x] Contatore messaggi non letti nell'header (polling ogni 30s o WebSocket)

**File coinvolti:** `app/api/conversations/` routes, aggiornamento componenti chat

---

### Step 2.8 — API Recensioni
**Priorità:** Media | **Effort:** Basso

**Cosa fare:**
- [x] `POST /api/reviews` — Crea recensione (solo dopo transazione completata)
- [x] `GET /api/users/[id]/reviews` — Leggi recensioni di un utente
- [ ] Validazione: non duplicata, solo per transazioni completate
- [ ] Ricalcolo automatico rating utente dopo nuova recensione
- [ ] Collegare UI feedback alle API reali

**File coinvolti:** `app/api/reviews/` routes, aggiornamento componenti

---

### Step 2.9 — API Ricerche Salvate e Notifiche
**Priorità:** Media | **Effort:** Medio | **US:** US-016

**Cosa fare:**
- [x] `GET /api/saved-searches` — Lista ricerche salvate
- [x] `POST /api/saved-searches` — Salva ricerca con filtri
- [x] `DELETE /api/saved-searches/[id]` — Elimina ricerca salvata
- [x] `PATCH /api/saved-searches/[id]` — Modifica frequenza notifica
- [x] `GET /api/notifications` — Lista notifiche utente
- [x] `PATCH /api/notifications/read` — Segna notifiche come lette
- [ ] Job schedulato: controlla nuovi annunci per ricerche salvate → crea notifica
- [ ] Collegare UI alle API

**File coinvolti:** `app/api/saved-searches/`, `app/api/notifications/`

---

### Step 2.10 — API Segnalazioni e Moderazione
**Priorità:** Bassa | **Effort:** Basso | **US:** US-028

**Cosa fare:**
- [x] `POST /api/reports` — Crea segnalazione
- [x] `GET /api/admin/reports` — Lista segnalazioni (solo admin)
- [x] `PATCH /api/admin/reports/[id]` — Gestisci segnalazione (approva/rifiuta)
- [ ] Dashboard admin base per moderazione
- [x] Collegare UI segnalazione alle API

**File coinvolti:** `app/api/reports/`, `app/api/admin/`, pagina admin

---

### Step 2.11 — Email Transazionali
**Priorità:** Media | **Effort:** Medio

**Cosa fare:**
- [ ] Configurare **Resend** (o SendGrid) per invio email
- [ ] Template email: Verifica email, Recupero password, Nuovo messaggio ricevuto, Annuncio preferito ridotto di prezzo, Nuovi annunci per ricerca salvata, Ricevuta pagamento
- [ ] Email HTML responsive con branding Rotella.com
- [ ] Rate limiting per evitare spam

**File coinvolti:** `lib/email.ts`, template email

---

## FASE 3: MONETIZZAZIONE E NEGOZI
> Obiettivo: implementare pagamenti e funzionalità business.

---

### Step 3.1 — Integrazione Stripe
**Priorità:** Alta | **Effort:** Alto | **US:** US-032

**Cosa fare:**
- [ ] Setup Stripe account e API keys
- [ ] Checkout session per promozione "In Evidenza" (24h €2.99, 3gg €5.99, 7gg €9.99)
- [ ] Checkout session per promozione "Galleria" (€4.99)
- [ ] Checkout session per promozione "Urgente" (€1.99)
- [ ] Checkout session per "Rilancio" (€0.99)
- [ ] Webhook Stripe per conferma pagamento → attiva promozione
- [ ] Scadenza automatica promozioni (cron job)
- [ ] Storico pagamenti in dashboard utente

**File coinvolti:** `app/api/payments/`, `app/api/webhooks/stripe/`

---

### Step 3.2 — Pacchetti Venditori
**Priorità:** Media | **Effort:** Medio | **US:** US-022

**Cosa fare:**
- [ ] Acquisto pacchetti crediti (5 rilanci €3.99, 10 rilanci €6.99, Mix €12.99)
- [ ] Gestione crediti in database (tabella `UserCredit`)
- [ ] Utilizzo crediti da gestione annuncio
- [ ] UI pacchetti in dashboard

**File coinvolti:** API pagamenti, dashboard

---

### Step 3.3 — Profilo Negozio
**Priorità:** Bassa | **Effort:** Alto | **US:** US-023, US-024

**Cosa fare:**
- [ ] Registrazione negozio: ragione sociale, P.IVA, logo, descrizione, indirizzo, orari
- [ ] Verifica P.IVA (mock o API Camera di Commercio)
- [ ] Badge "Negozio verificato" su profilo e annunci
- [ ] Vetrina negozio con tutti gli annunci
- [ ] Piani abbonamento: Basic (gratis, 10 annunci), Pro (€29.99/mese), Premium (€79.99/mese)
- [ ] Stripe Subscription per pagamento ricorrente
- [ ] Analytics negozio: visualizzazioni, contatti, conversioni

**File coinvolti:** schema Prisma esteso, API negozi, UI negozio

---

## ORDINE DI IMPLEMENTAZIONE CONSIGLIATO

### Sprint 1 (Fondamenta Frontend)
1. **Step 1.1** — Dati Mock Completi
2. **Step 1.2** — Marketplace Funzionale
3. **Step 1.3** — Ricerca Header

### Sprint 2 (Dettagli e Interazioni)
4. **Step 1.4** — Dettaglio Annuncio
5. **Step 1.5** — Sistema Preferiti
6. **Step 1.6** — Post Annuncio

### Sprint 3 (Area Utente)
7. **Step 1.7** — Profilo Utente
8. **Step 1.8** — Dashboard
9. **Step 1.12** — Homepage Migliorata

### Sprint 4 (Comunicazione e Social)
10. **Step 1.9** — Messaggistica
11. **Step 1.10** — Feedback e Recensioni
12. **Step 1.13** — Segnalazioni

### Sprint 5 (Polish)
13. **Step 1.11** — Pagine Statiche
14. **Step 1.14** — Dark Mode e Responsive
15. **Step 1.15** — SEO

### Sprint 6 (Backend Core)
16. **Step 2.1** — Database e ORM
17. **Step 2.2** — Autenticazione
18. **Step 2.3** — API Annunci
19. **Step 2.4** — Upload Immagini

### Sprint 7 (Backend Social)
20. **Step 2.5** — API Utenti
21. **Step 2.6** — API Preferiti
22. **Step 2.7** — API Messaggistica
23. **Step 2.8** — API Recensioni

### Sprint 8 (Backend Avanzato)
24. **Step 2.9** — Ricerche Salvate e Notifiche
25. **Step 2.10** — Segnalazioni e Moderazione
26. **Step 2.11** — Email Transazionali

### Sprint 9 (Monetizzazione)
27. **Step 3.1** — Stripe
28. **Step 3.2** — Pacchetti Venditori
29. **Step 3.3** — Profilo Negozio

---

**Documento creato:** 8 Febbraio 2026
**Versione:** 1.1
**Aggiornamento:** 9 Febbraio 2026 - Iniziata FASE 2: Backend
**Approccio:** Frontend-first, poi Backend
**Stack target:** Next.js 15 + PostgreSQL + Prisma + NextAuth + Stripe + Cloudinary
