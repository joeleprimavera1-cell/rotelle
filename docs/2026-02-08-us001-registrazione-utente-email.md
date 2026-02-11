# Documento di Progetto: Registrazione Utente con Email

**Data:** 2026-02-08  
**User Story:** US-001 - Registrazione utente con email  
**Stato:** Completato

## Descrizione

Implementare un sistema di registrazione e autenticazione completa per permettere agli utenti di creare un account con email e password, verificare la loro email, fare login, e recuperare la password.

## Requisiti

### Form Registrazione
- Campi obbligatori: email, password, conferma password, nome
- Validazione email in formato corretto
- Password minimo 8 caratteri con almeno una maiuscola, una minuscola e un numero
- Email di verifica inviata all'indirizzo specificato
- Account non attivo finché email non è verificata

### Login
- Login con email + password
- Messaggi di errore chiari per credenziali errate

### Recupero Password
- Recupero password via email
- Link per impostare nuova password
- Validazione nuova password (stessi requisiti di registrazione)

### Interfaccia
- Pagine: `/registrati`, `/login`, `/recupero-password`
- Navigazione tra pagine
- Link da header/footer alle pagine di autenticazione

## Implementazione

### Struttura Pagine
- `/app/(auth)/registrati/page.tsx` - Pagina registrazione
- `/app/(auth)/login/page.tsx` - Pagina login
- `/app/(auth)/recupero-password/page.tsx` - Pagina recupero password

### Componenti
- `components/auth/RegistrationForm.tsx` - Form registrazione
- `components/auth/LoginForm.tsx` - Form login
- `components/auth/PasswordResetForm.tsx` - Form recupero password
- `components/auth/PasswordResetConfirm.tsx` - Conferma nuova password

### Types
- Aggiornare `lib/types.ts` con:
  - `User`: id, email, name, emailVerified, createdAt
  - `AuthState`: user, loading, error

### Mock Data
- Aggiornare `lib/constants.ts` con:
  - `MOCK_USERS`: array utenti di esempio
  - `Mock Auth Functions`: funzioni simulate per registrazione, login, verifica, recupero

### Validazioni
- Email regex pattern
- Password regex pattern: `^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$`
- Conferma password deve coincidere

### Gestione Stato
- Context API o Zustand per gestione autenticazione
- localStorage per persistenza sessione (mock)
- Router redirect dopo login/registrazione

## Test e Verifica
- Typecheck passa (`npm run typecheck` se configurato, altrimenti no errors in TypeScript)
- Lint passa (`npm run lint`)
- Verifica in browser:
  - Registrazione con email valida e password corretta
  - Registrazione con email invalida mostra errore
  - Registrazione con password debole mostra errore
  - Login con credenziali corrette
  - Login con credenziali errate mostra errore
  - Recupero password invia email simulata
  - Verifica email attiva account

## Success Criteria
- [x] Form registrazione con tutti i campi richiesti
- [x] Validazione email in formato corretto
- [x] Password minimo 8 caratteri con maiuscola, minuscola e numero
- [x] Email di verifica inviata all'indirizzo specificato
- [x] Account non attivo finché email non è verificata
- [x] Login con email+password funzionante
- [x] Recupero password via email
- [x] Typecheck/lint passes
