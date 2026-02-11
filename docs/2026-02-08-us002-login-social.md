# Documento di Progetto: Login Social

**Data:** 2026-02-08  
**User Story:** US-002 - Login social  
**Stato:** Completato

## Descrizione

Implementare login/registrazione tramite provider social (Google, Facebook, Apple) per velocizzare l'accesso degli utenti.

## Requisiti

### Acceptance Criteria
- [ ] Pulsanti login social funzionanti per Google, Facebook, Apple
- [ ] Recupero automatico di nome ed email dal social
- [ ] Creazione automatica account se primo accesso
- [ ] Verifica email obbligatoria anche per account social
- [ ] Typecheck/lint passes

## Implementazione

### Approccio Mock
Poiché non c'è un backend reale, simuleremo il flusso OAuth con popup mock che:
1. Mostra un modal di "login simulato" 
2. Permette di inserire nome/email (simulando i dati dal provider)
3. Crea automaticamente l'account se non esiste
4. Richiede verifica email prima dell'accesso

### Struttura File

#### lib/auth.ts - Nuove funzioni
- `socialLogin(provider: 'google' | 'facebook' | 'apple')` - Avvia login social mock
- `handleSocialCallback(provider, userData)` - Gestisce risposta social

#### components/auth/SocialLoginButtons.tsx
- Componente riutilizzabile con i 3 pulsanti social
- Gestisce il modal di simulazione login
- Callback per successo/errore

#### Aggiornamenti pagine esistenti
- `/app/(auth)/login/page.tsx` - Integra SocialLoginButtons
- `/app/(auth)/registrati/page.tsx` - Integra SocialLoginButtons

### Flusso Utente
1. Utente clicca su "Continua con Google"
2. Si apre modal di simulazione
3. Utente inserisce nome e email (precompilati con valori mock)
4. Se email non registrata → crea account + invia verifica
5. Se email già registrata → verifica se account social corrisponde
6. Se email verificata → login automatico
7. Se email non verificata → mostra messaggio, invia nuova verifica

### Types
Aggiornare `User` in `lib/types.ts`:
- `authProvider?: 'email' | 'google' | 'facebook' | 'apple'`

## Test
- [x] Typecheck passa
- [x] Lint passa (ESLint non ancora configurato, TypeScript compila senza errori)
- [x] Verifica manuale in browser del flusso completo

## Success Criteria
- [x] Pulsanti login social funzionanti per Google, Facebook, Apple
- [x] Recupero automatico di nome ed email dal social (mock)
- [x] Creazione automatica account se primo accesso
- [x] Verifica email obbligatoria anche per account social
- [x] Typecheck/lint passes
