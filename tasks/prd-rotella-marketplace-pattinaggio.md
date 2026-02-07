# PRD: Rotella.com - Marketplace del Pattinaggio

## Introduction

Rotella.com è un marketplace verticale specializzato per la compravendita di attrezzatura di pattinaggio in tutte le sue discipline. Il prodotto risolve il problema dell'elevato costo dell'attrezzatura da pattinaggio, permettendo a famiglie, atleti e appassionati di acquistare prodotti usati a prezzi vantaggiosi e vendere attrezzatura non più utilizzata. Il modello è ispirato a Subito.it con focus specifico sul mondo del pattinaggio italiano.

## Goals

- Permettere la compravendita di attrezzatura di pattinaggio usata e nuova tra privati (C2C) e negozi (B2C)
- Offrire un sistema di ricerca e filtraggio specializzato per discipline e categorie di pattinaggio
- Fornire un sistema di comunicazione sicuro tra acquirenti e venditori
- Implementare un sistema di reputazione per aumentare la fiducia tra utenti
- Generare revenue attraverso promozione annunci e abbonamenti per negozi
- Raggiungere 5.000 annunci pubblicati e 2.000 utenti registrati nei primi 6 mesi
- Mantenere il 95%+ di annunci con foto

## User Stories

### US-001: Registrazione utente con email

**Description:** Come nuovo utente, voglio registrarmi con email e password per poter inserire annunci e contattare venditori.

**Acceptance Criteria:**

- [ ] Form registrazione con campi: email, password, conferma password, nome
- [ ] Validazione email in formato corretto
- [ ] Password minimo 8 caratteri con maiuscola, minuscola e numero
- [ ] Email di verifica inviata all'indirizzo specificato
- [ ] Account non attivo finché email non è verificata
- [ ] Login con email+password funzionante
- [ ] Recupero password via email
- [ ] Typecheck/lint passes

### US-002: Login social

**Description:** Come nuovo utente, voglio registrarmi/login con Google, Facebook o Apple per velocizzare l'accesso.

**Acceptance Criteria:**

- [ ] Pulsanti login social funzionanti per Google, Facebook, Apple
- [ ] Recupero automatico di nome ed email dal social
- [ ] Creazione automatica account se primo accesso
- [ ] Verifica email obbligatoria anche per account social
- [ ] Typecheck/lint passes

### US-003: Verifica telefono opzionale

**Description:** Come venditore, voglio verificare il mio numero di telefono per aumentare la mia reputazione e fiducia.

**Acceptance Criteria:**

- [ ] Form per inserimento numero di telefono (+ prefisso Italia)
- [ ] Invio codice SMS di verifica a 6 cifre
- [ ] Inserimento codice di verifica con validazione
- [ ] Badge "Telefono verificato" visibile sul profilo dopo verifica
- [ ] Possibilità di modificare numero con nuova verifica
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-004: Profilo utente base

**Description:** Come utente, voglio un profilo con foto, nome, località e statistiche per essere riconoscibile dalla community.

**Acceptance Criteria:**

- [ ] Profilo con: foto avatar, nome/nickname, biografia (max 300 caratteri), località (regione, provincia, città)
- [ ] Statistiche visibili: annunci attivi, annunci venduti, feedback ricevuti, data iscrizione
- [ ] Badge visualizzati: verificato email, verificato telefono, venditore top
- [ ] Modifica profilo accessibile dall'area riservata
- [ ] Upload foto avatar con crop/resize automatico
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-005: Sistema feedback e reputazione

**Description:** Come acquirente, voglio lasciare feedback su venditori per aiutare la community a identificare venditori affidabili.

**Acceptance Criteria:**

- [ ] Sistema feedback a 5 stelle + commento testuale (max 500 caratteri)
- [ ] Feedback lasciabile solo dopo transazione completata
- [ ] Calcolo automatico % feedback positivi (4-5 stelle)
- [ ] Media stelle visualizzata sul profilo utente
- [ ] Badge "Venditore Top" per utenti con 20+ feedback e 95%+ positivi
- [ ] Pagina profilo mostra ultimi 10 feedback ricevuti
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-006: Inserimento annuncio base

**Description:** Come venditore, voglio inserire un annuncio per vendere la mia attrezzatura di pattinaggio.

**Acceptance Criteria:**

- [ ] Form inserimento annuncio con campi obbligatori: titolo (max 50 char), descrizione (30-2000 char), categoria, sottocategoria, condizione, prezzo/località, minimo 1 foto
- [ ] Select categoria: 9 discipline (Artistico, Corsa, Hockey, Derby, Skateboard, Freestyle, Aggressive, Fitness, Ghiaccio)
- [ ] Select sottocategoria dinamica basata su categoria scelta (pattini, telai, ruote, ecc.)
- [ ] Select condizione: Nuovo con etichetta / Come nuovo / Buono / Accettabile
- [ ] Input prezzo in EUR o opzioni "Trattabile" e "Regalo"
- [ ] Select località con autocompletamento: regione > provincia > comune
- [ ] Upload fino a 10 foto con drag-and-drop e ordinamento
- [ ] Anteprima annuncio prima della pubblicazione
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-007: Campi specifici pattinaggio

**Description:** Come venditore, voglio inserire dettagli specifici dell'attrezzatura (taglia, marca, livello) per facilitare la vendita.

**Acceptance Criteria:**

- [ ] Campo opzionale taglia (EU) per pattini e abbigliamento
- [ ] Campo opzionale marca con lista precompilata + opzione "Altro"
- [ ] Campo opzionale livello: Principiante / Intermedio / Avanzato / Professionale
- [ ] Campo opzionale anno di acquisto
- [ ] Campo opzionale km percorsi (per ruote/pattini corsa)
- [ ] Campo opzionale URL video YouTube
- [ ] Preview video embed se URL YouTube fornito
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-008: Gestione annunci personali

**Description:** Come venditore, voglio gestire i miei annunci (modificare, archiviare, eliminare) dalla mia area riservata.

**Acceptance Criteria:**

- [ ] Lista annunci personali con tab: Attivi, Venduti, Archiviati, In moderazione
- [ ] Azione modifica annuncio (tutti i campi editabili)
- [ ] Azione segna come venduto (cambia stato, calcola statistiche)
- [ ] Azione archivia (rimuove dai risultati ma mantieni in archivio)
- [ ] Azione elimina (rimozione definitiva con conferma)
- [ ] Azione rilancia (riporta in cima ai risultati)
- [ ] Indicatore data pubblicazione e visualizzazioni
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-009: Ricerca full-text

**Description:** Come acquirente, voglio cercare annunci per testo per trovare prodotti specifici.

**Acceptance Criteria:**

- [ ] Barra ricerca in homepage con placeholder "Cerca pattini, ruote, accessori..."
- [ ] Ricerca full-text su titolo e descrizione annunci
- [ ] Auto-completamento con suggerimenti durante digitazione
- [ ] Salvataggio ricerche recenti (max 5)
- [ ] Mostra storico ricerche recenti come suggerimenti
- [ ] Risultati ricerca visualizzati in griglia di card
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-010: Filtri avanzati di ricerca

**Description:** Come acquirente, voglio filtrare i risultati per disciplina, località, prezzo, condizione per trovare esattamente ciò che cerco.

**Acceptance Criteria:**

- [ ] Filtro disciplina (9 categorie)
- [ ] Filtro sottocategoria dinamico basato su disciplina
- [ ] Filtro località: Tutta Italia / Regione / Provincia / Comune
- [ ] Filtro raggio km con input numero (5, 10, 25, 50, 100 km)
- [ ] Filtro prezzo con slider min-max
- [ ] Filtro condizione (multi-select)
- [ ] Filtro taglia per prodotti correlati
- [ ] Filtro marca (multi-select con ricerca)
- [ ] Filtro livello (multi-select)
- [ ] Toggle "Solo con spedizione"
- [ ] Toggle "Solo con foto"
- [ ] Count risultati per ogni opzione filtro
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-011: Ordinamento risultati

**Description:** Come acquirente, voglio ordinare i risultati per rilevanza, prezzo o data per trovare facilmente le migliori opportunità.

**Acceptance Criteria:**

- [ ] Select ordinamento con opzioni: Più recenti, Prezzo crescente, Prezzo decrescente, Più rilevanti
- [ ] Ordinamento default "Più recenti"
- [ ] Ordinamento "Più rilevanti" basato su: freschezza, foto, completeness, boosted
- [ ] Ordinamento mantenuto nei filtri URL
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-012: Visualizzazione griglia e lista

**Description:** Come acquirente, voglio cambiare visualizzazione tra griglia e lista in base alle mie preferenze.

**Acceptance Criteria:**

- [ ] Toggle icona griglia/lista
- [ ] Visualizzazione griglia: card con foto grande, titolo, prezzo, località
- [ ] Visualizzazione lista: riga compatta con foto piccola, dettagli orizzontali
- [ ] Preferenza salvata in localStorage
- [ ] Responsive: mobile default griglia, opzione lista disponibile
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-013: Dettaglio annuncio

**Description:** Come acquirente, voglio vedere tutti i dettagli dell'annuncio per valutare se il prodotto mi interessa.

**Acceptance Criteria:**

- [ ] Pagina dettaglio con: galleria foto (max 10) con navigazione, titolo, prezzo, condizioni, descrizione completa
- [ ] Sezione dettagli specifici: taglia, marca, livello, anno, km (se presenti)
- [ ] Sezione posizione: mappa con località, regione, provincia
- [ ] Badge stato: Nuovo, Come nuovo, Buono, Accettabile (colorati)
- [ ] Info venditore: nome, foto, località, % feedback, badge
- [ ] Data pubblicazione e numero visualizzazioni
- [ ] Pulsanti: Contatta venditore, Salva nei preferiti, Segnala
- [ ] Breadcrumb navigazione: Home > Categoria > Sottocategoria > Annuncio
- [ ] URL SEO-friendly: rotella.com/annuncio/[slug]-[id]
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-014: Messaggistica interna

**Description:** Come acquirente, voglio contattare il venditore tramite chat interna per chiedere dettagli sul prodotto.

**Acceptance Criteria:**

- [ ] Icona chat/messaggistica in dettaglio annuncio
- [ ] Modulo invio messaggio con input testo (max 1000 caratteri)
- [ ] Lista conversazioni con anteprima ultimo messaggio e data
- [ ] Badge contatore messaggi non letti
- [ ] Notifica browser/email per nuovi messaggi
- [ ] Stato messaggio: inviato, letto
- [ ] Possibilità allegare immagini (max 3, max 2MB ciascuna)
- [ ] Template messaggi rapidi: "È ancora disponibile?", "Accetti trattative?", "Puoi fare altre foto?"
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-015: Preferiti (Salvati)

**Description:** Come acquirente, voglio salvare annunci nei preferiti per ritrovarli facilmente.

**Acceptance Criteria:**

- [ ] Icona cuoricino in card annuncio e dettaglio
- [ ] Toggle salva/rimuovi con animazione
- [ ] Sezione "Preferiti" in area riservata
- [ ] Lista preferiti con miniatura, titolo, prezzo, data salvataggio
- [ ] Notifica push/email quando prezzo di preferito viene ridotto
- [ ] Ordinamento preferiti per data salvataggio o prezzo
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-016: Ricerche salvate e alert

**Description:** Come acquirente, voglio salvare ricerche complesse e ricevere notifiche quando arrivano nuovi annunci corrispondenti.

**Acceptance Criteria:**

- [ ] Pulsante "Salva ricerca" dopo aver applicato filtri
- [ ] Nome personalizzabile per ricerca salvata
- [ ] Sezione "Ricerche salvate" in area riservata
- [ ] Lista ricerche salvate con: nome, filtri applicati, count attuale, data salvataggio
- [ ] Toggle notifica per ogni ricerca: Giornaliera / Settimanale / Disattivata
- [ ] Email/notifica con nuovi annunci corrispondenti
- [ ] Azione rapida "Vedi risultati" da ricerca salvata
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-017: Dashboard utente

**Description:** Come utente registrato, voglio una dashboard per vedere rapidamente riepilogo delle mie attività.

**Acceptance Criteria:**

- [ ] Riepilogo annunci: attivi, venduti questo mese, visualizzazioni totali
- [ ] Riepilogo messaggi: non letti, conversazioni attive
- [ ] Riepilogo feedback: nuovi da leggere, % positivi
- [ ] Riepilogo preferiti: count totale, nuovi con prezzo ridotto
- [ ] Link rapidi: Inserisci annuncio, I miei annunci, Messaggi, Preferiti
- [ ] Grafico andamento visualizzazioni annunci ultimi 30 giorni
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-018: Promozione annuncio "In Evidenza"

**Description:** Come venditore, voglio pagare per mettere il mio annuncio in cima ai risultati per vendere più velocemente.

**Acceptance Criteria:**

- [ ] Opzione "Metti in evidenza" nella gestione annuncio
- [ ] Select durata: 24 ore (€2.99), 3 giorni (€5.99), 7 giorni (€9.99)
- [ ] Pagamento integrato con carta/PayPal
- [ ] Badge "In Evidenza" visibile su card annuncio (colore oro)
- [ ] Annunci in evidenza mostrati primi nei risultati
- [ ] Conteggio giorni rimanenti visibile al venditore
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-019: Promozione annuncio "Galleria"

**Description:** Come venditore, voglio pagare per avere posizione prioritaria e badge speciale nella ricerca.

**Acceptance Criteria:**

- [ ] Opzione "Galleria" nella gestione annuncio (€4.99)
- [ ] Pagamento integrato
- [ ] Badge "Galleria" speciale (icona stella) su card annuncio
- [ ] Annunci Galleria mostrati dopo "In Evidenza" ma prima dei normali
- [ ] Posizionamento prioritario permanente (nessuna scadenza)
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-020: Promozione annuncio "Urgente"

**Description:** Come venditore, voglio segnare il mio annuncio come urgente per attirare attenzione.

**Acceptance Criteria:**

- [ ] Opzione "Urgente" nella gestione annuncio (€1.99)
- [ ] Pagamento integrato
- [ ] Badge "Urgente" arancione con icona fulmine su card annuncio
- [ ] Badge visibile anche in dettaglio annuncio
- [ ] Non influisce su ordinamento, solo visivo
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-021: Rilancio annuncio

**Description:** Come venditore, voglio pagare per riportare il mio annuncio in cima ai risultati senza modificarlo.

**Acceptance Criteria:**

- [ ] Opzione "Rilancia" nella gestione annuncio (€0.99)
- [ ] Pagamento integrato
- [ ] Azione aggiorna data pubblicazione a adesso
- [ ] Annuncio riposizionato in cima ai risultati (non-promozionati)
- [ ] Crediti multipli acquistabili in pacchetto: 5 (€3.99), 10 (€6.99)
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-022: Pacchetti venditori frequenti

**Description:** Come venditore frequente, voglio acquistare pacchetti di servizi a prezzo scontato.

**Acceptance Criteria:**

- [ ] Sezione "Pacchetti" in area riservata
- [ ] Pacchetto 5 rilanci a €3.99 (sconto 20%)
- [ ] Pacchetto 10 rilanci a €6.99 (sconto 30%)
- [ ] Pacchetto Mix: 3 Evidenza 24h + 5 Rilanci a €12.99
- [ ] Crediti utilizzabili da gestione annuncio
- [ ] Crediti non scadono
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-023: Profilo negozio verificato

**Description:** Come proprietario di negozio, voglio un profilo negozio dedicato per vendere come attività commerciale.

**Acceptance Criteria:**

- [ ] Registrazione negozio con: ragione sociale, P.IVA, logo, descrizione, indirizzo, telefono, email, orari, sito web
- [ ] Verifica P.IVA obbligatoria
- [ ] Badge "Negozio verificato" visibile su profilo e annunci
- [ ] Vetrina negozio con tutti gli annunci del negozio
- [ ] Statistiche: annunci attivi, vendite totali, media feedback
- [ ] Link social: Instagram, Facebook, TikTok
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-024: Abbonamenti negozi

**Description:** Come negozio, voglio sottoscrivere un abbonamento mensile per avere vantaggi extra.

**Acceptance Criteria:**

- [ ] Piano Basic (gratis): max 10 annunci attivi, funzionalità base
- [ ] Piano Pro (€29.99/mese): annunci illimitati, badge "Pro", statistiche avanzate, supporto prioritario
- [ ] Piano Premium (€79.99/mese): tutto Pro + 10 evidenza/mese incluse, analytics completo, account manager
- [ ] Pagamento ricorrente mensile o annuale (2 mesi gratis)
- [ ] Dashboard negozio con analytics: visualizzazioni, contatti, conversioni
- [ ] Gestione annunci con bulk edit
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-025: Homepage con categorie e annunci

**Description:** Come visitatore, voglio una homepage chiara con categorie e annunci in evidenza per iniziare la navigazione.

**Acceptance Criteria:**

- [ ] Hero section con barra ricerca prominente
- [ ] Griglia 9 discipline con icona/nome e count annunci
- [ ] Sezione "In Evidenza" con 12 annunci promozionati
- [ ] Sezione "Ultimi inseriti" con 12 annunci recenti
- [ ] Sezione "Più cercati" con le sottocategorie popolari
- [ ] CTA "Vendi ora" ben visibile
- [ ] Link a "Come funziona", "Chi siamo", "Negozi"
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-026: Pagina categoria/disciplina

**Description:** Come acquirente, voglio una pagina dedicata per ogni disciplina di pattinaggio con annunci e filtri specifici.

**Acceptance Criteria:**

- [ ] URL SEO-friendly: rotella.com/pattini-artistici/
- [ ] Header con nome disciplina, descrizione brevissima, count totale annunci
- [ ] Hero image specifica per disciplina
- [ ] Filtri pre-applicati per la disciplina
- [ ] Lista sottocategorie con count (es. Pattini completi, Ruote, Telai...)
- [ ] Griglia annunci della disciplina
- [ ] Sezione "Guide e consigli" specifica per disciplina
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-027: Pagina statiche base

**Description:** Come visitatore, voglio pagine informative per capire come funziona il marketplace e chi siamo.

**Acceptance Criteria:**

- [ ] Pagina "Chi siamo" con storia, missione, team
- [ ] Pagina "Come funziona" con guida venditori e acquirenti
- [ ] Pagina "Sicurezza" con consigli anti-truffa
- [ ] Pagina "Tariffe" con tabella servizi a pagamento
- [ ] Pagina "Contatti" con form e FAQ
- [ ] Pagina "Termini e Condizioni"
- [ ] Pagina "Privacy Policy"
- [ ] Pagina "Cookie Policy"
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-028: Segnalazione annunci e utenti

**Description:** Come utente, voglio segnalare annunci o messaggi inappropriati per mantenere il marketplace sicuro.

**Acceptance Criteria:**

- [ ] Link "Segnala" in dettaglio annuncio
- [ ] Link "Segnala" in chat messaggi
- [ ] Form segnalazione con motivazione: Prodotto contraffatto, Contenuto offensivo, Prezzo errato, Foto reali mancanti, Spam, Altro
- [ ] Campo note aggiuntive (max 500 caratteri)
- [ ] Conferma segnalazione inviata
- [ ] Dashboard moderazione per admin con lista segnalazioni
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-029: Guida alle taglie

**Description:** Come acquirente, voglio una guida alle taglie per scegliere la misura corretta di pattini.

**Acceptance Criteria:**

- [ ] Pagina "Guida taglie" accessibile da footer e link nella pagina annuncio
- [ ] Tabella conversione taglie EU/US/UK per principali marche (Risport, Roll-line, Rollerblade, ecc.)
- [ ] Istruzioni "Come misurare il piede" con illustrazioni
- [ ] FAQ specifiche: "Le taglie corrono?", "Come devono calzare?"
- [ ] Linkabile da dettagli annuncio quando taglia presente
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

### US-030: SEO base e meta tags

**Description:** Come piattaforma, vogliamo che le pagine siano ottimizzate per i motori di ricerca.

**Acceptance Criteria:**

- [ ] Title dinamico per ogni pagina: "[Nome prodotto] | Rotella.com" per annunci, "[Discipline] | Rotella.com" per categorie
- [ ] Meta description dinamica per ogni annuncio (prime 150 caratteri descrizione)
- [ ] Open Graph tags per condivisione social: title, description, image, url
- [ ] Schema.org markup per Product su annunci
- [ ] Schema.org markup for BreadcrumbList
- [ ] Sitemap XML con tutte le pagine importanti
- [ ] Robots.txt corretto
- [ ] Canonical tags su pagine duplicate
- [ ] Typecheck/lint passes

### US-031: Responsive design

**Description:** Come utente mobile, voglio un'esperienza ottimale su smartphone e tablet.

**Acceptance Criteria:**

- [ ] Layout mobile-first responsive
- [ ] Breakpoints: mobile (<640px), tablet (640-1024px), desktop (>1024px)
- [ ] Touch-friendly: pulsanti minimo 44x44px
- [ ] Hamburger menu su mobile
- [ ] Galleria foto swipeabile su mobile
- [ ] Input numerici con tastiera corretta su mobile
- [ ] Upload foto da camera o gallery su mobile
- [ ] Performance: <3s load time su 3G
- [ ] Verify in browser using dev-browser skill su mobile

### US-032: Pagamenti promozioni

**Description:** Come venditore, voglio pagare le promozioni con carta di credito o PayPal.

**Acceptance Criteria:**

- [ ] Integrazione Stripe per pagamenti carta
- [ ] Integrazione PayPal per checkout PayPal
- [ ] Form pagamento sicuro con 3D Secure
- [ ] Salvataggio carte per acquisti futuri (opzionale)
- [ ] Email ricevuta dopo pagamento
- [ ] Storico pagamenti in area riservata
- [ ] Gestione errori pagamento con messaggi chiari
- [ ] Typecheck/lint passes
- [ ] Verify in browser using dev-browser skill

## Functional Requirements

### Autenticazione e Utenti
- FR-1: Il sistema deve permettere la registrazione con email/password
- FR-2: Il sistema deve permettere login social (Google, Facebook, Apple)
- FR-3: Il sistema deve inviare email di verifica all'indirizzo fornito
- FR-4: Il sistema deve permettere verifica telefono opzionale con codice SMS
- FR-5: Il sistema deve permettere recupero password via email
- FR-6: Il sistema deve permettere modifica profilo con foto avatar, nome, bio, località
- FR-7: Il sistema deve calcolare e mostrare statistiche utente (annunci, feedback, iscrizione)
- FR-8: Il sistema deve assegnare badge basati su verifiche e attività

### Annunci
- FR-9: Il sistema deve permettere inserimento annunci con titolo, descrizione, categoria, sottocategoria, condizione, prezzo/località, foto
- FR-10: Il sistema deve supportare 9 discipline di pattinaggio come categorie principali
- FR-11: Il sistema deve fornire sottocategorie dinamiche basate sulla categoria selezionata
- FR-12: Il sistema deve permettere upload fino a 10 foto per annuncio
- FR-13: Il sistema deve permettere campi opzionali specifici: taglia, marca, livello, anno, km, video YouTube
- FR-14: Il sistema deve assegnare URL SEO-friendly a ogni annuncio
- FR-15: Il sistema deve permettere modifica, archiviazione, eliminazione, rilancio annunci
- FR-16: Il sistema deve permettere segnare un annuncio come venduto

### Ricerca
- FR-17: Il sistema deve fornire ricerca full-text su titolo e descrizione
- FR-18: Il sistema deve fornire auto-completamento durante digitazione ricerca
- FR-19: Il sistema deve fornire filtri avanzati: disciplina, sottocategoria, località, raggio km, prezzo, condizione, taglia, marca, livello
- FR-20: Il sistema deve permettere ordinamento per: più recenti, prezzo crescente/decrescente, più rilevanti
- FR-21: Il sistema deve permettere toggle visualizzazione griglia/lista
- FR-22: Il sistema deve mantenere stato filtri in URL query params

### Comunicazione
- FR-23: Il sistema deve fornire sistema messaggistica interna tra utenti
- FR-24: Il sistema deve inviare notifiche per nuovi messaggi
- FR-25: Il sistema deve permettere allegare immagini ai messaggi
- FR-26: Il sistema deve fornire template messaggi rapidi
- FR-27: Il sistema deve mostrare contatore messaggi non letti

### Preferiti e Ricerche Salvate
- FR-28: Il sistema deve permettere salvare annunci nei preferiti
- FR-29: Il sistema deve permettere salvare ricerche con filtri
- FR-30: Il sistema deve inviare notifiche per nuovi annunci corrispondenti a ricerche salvate
- FR-31: Il sistema deve notificare riduzione prezzo su preferiti

### Reputazione
- FR-32: Il sistema deve permettere lasciare feedback 1-5 stelle + commento dopo transazione
- FR-33: Il sistema deve calcolare % feedback positivi e media stelle
- FR-34: Il sistema deve assegnare badge "Venditore Top" per utenti con 20+ feedback e 95%+ positivi
- FR-35: Il sistema deve mostrare ultimi 10 feedback ricevuti sul profilo

### Dashboard
- FR-36: Il sistema deve fornire dashboard con riepilogo attività utente
- FR-37: Il sistema deve mostrare statistiche: annunci attivi, venduti, visualizzazioni, messaggi non letti
- FR-38: Il sistema deve fornire grafico andamento visualizzazioni

### Monetizzazione
- FR-39: Il sistema deve permettere pagamento per promozione "In Evidenza" (24h/3gg/7gg)
- FR-40: Il sistema deve permettere pagamento per promozione "Galleria"
- FR-41: Il sistema deve permettere pagamento per promozione "Urgente"
- FR-42: Il sistema deve permettere pagamento per "Rilancio" annuncio
- FR-43: Il sistema deve offrire pacchetti venditori frequenti con crediti
- FR-44: Il sistema deve mostrare annunci promozionati in cima ai risultati
- FR-45: Il sistema deve applicare badge visivi per promozioni attive

### Negozi
- FR-46: Il sistema deve permettere creazione profilo negozio con verifica P.IVA
- FR-47: Il sistema deve assegnare badge "Negozio verificato"
- FR-48: Il sistema deve offrire piani abbonamento: Basic (gratis), Pro (€29.99/mese), Premium (€79.99/mese)
- FR-49: Il sistema deve fornire analytics per negozi: visualizzazioni, contatti, conversioni
- FR-50: Il sistema deve permettere annunci illimitati per piani a pagamento

### Moderazione
- FR-51: Il sistema deve permettere segnalazione annunci e utenti con motivazione
- FR-52: Il sistema deve fornire dashboard moderazione per admin
- FR-53: Il sistema deve permettere rifiutare annunci con motivazione

### Contenuti
- FR-54: Il sistema deve fornire homepage con categorie, annunci in evidenza, ultimi inseriti
- FR-55: Il sistema deve fornire pagine dedicate per ogni disciplina
- FR-56: Il sistema deve fornire pagine statiche: Chi siamo, Come funziona, Sicurezza, Tariffe, Contatti, Termini, Privacy, Cookie
- FR-57: Il sistema deve fornire guida alle taglie con tabelle conversione

### SEO
- FR-58: Il sistema deve generare title e meta description dinamici
- FR-59: Il sistema deve implementare Open Graph tags per social
- FR-60: Il sistema deve implementare Schema.org markup
- FR-61: Il sistema deve generare sitemap XML

### Technical
- FR-62: Il sistema deve essere responsive su mobile, tablet, desktop
- FR-63: Il sistema deve integrare Stripe per pagamenti carta
- FR-64: Il sistema deve integrare PayPal per pagamenti
- FR-65: Il sistema deve inviare email transazionali (verifica, notifiche, ricevute)

## Non-Goals (Out of Scope)

- Sistema di pagamento sicuro "TuttoRotella" (gestione denaro, spedizioni) è fuori dalla prima versione
- App mobile nativa iOS/Android (fase successiva)
- Calendario eventi e gare
- Comparatore prezzi usato vs nuovo
- Funzionalità social avanzate (follower, post, feed)
- Video-chat o chiamate tra utenti
- Sistema di offerte/aste
- Integrazione corrieri per etichette spedizione
- Funzionalità multi-lingua (versione 1 solo italiano)
- Programma affiliazione con negozi esterni
- API pubblica per sviluppatori terzi

## Design Considerations

- Seguire pattern UX simili a Subito.it per familiarità utenti
- Color scheme: roller skating inspired ma professionale (da definire con design)
- Navigazione piuttosto piatta: massimo 3 click da homepage a qualsiasi annuncio
- Call-to-action evidenti: "Vendi ora", "Contatta", "Pubblica annuncio"
- Mobile-first approach per responsive design
- Loading states per tutte le azioni asincrone
- Empty states per liste vuote con CTA appropriate
- Accessibilità: WCAG 2.1 AA compliance

## Technical Considerations

- Frontend framework: React/Next.js per SEO e performance
- Backend: Node.js/Express o equivalente
- Database: PostgreSQL per dati relazionali
- Storage immagini: Cloudinary o AWS S3
- Ricerca: implementazione search efficiente (da valutare Algolia o Elasticsearch)
- Autenticazione: JWT token con refresh
- Email: SendGrid o Mailgun per transazionali
- Pagamenti: Stripe per carte, PayPal SDK
- Hosting: da definire (Vercel, AWS, ecc.)
- CI/CD per deploy automatizzato
- Environment staging prima di produzione

## Success Metrics

- 5.000+ annunci pubblicati entro 6 mesi dal lancio
- 2.000+ utenti registrati entro 6 mesi dal lancio
- 30%+ utenti registrati che pubblicano almeno un annuncio
- 60%+ annunci pubblicati con almeno 1 foto
- Tempo medio inserimento annuncio < 5 minuti
- Tempo medio risposta messaggi < 24 ore
- 10%+ annunci che ricevono almeno una promozione a pagamento
- 50+ negozi registrati entro 6 mesi
- NPS utenti > 40
- < 5% annunci segnalati/inappropriati

## Open Questions

- Qual è il budget per sviluppo e infrastruttura della versione 1?
- Quali marche di pattinaggio devono essere incluse nella lista precompilata?
- Ci sono partnership con federazioni o associazioni di pattinaggio?
- Qual è la strategia di acquisizione utenti iniziale?
- Servono funzionalità anti-spam specifiche oltre la segnalazione?
- Ci sono requisiti legali specifici per marketplace in Italia?
- Come verrà gestito il supporto clienti?

---

**Documento creato:** 7 Febbraio 2026
**Versione:** 1.0
**Stato:** Pronto per sviluppo
**Owner:** Product Team Rotella.com
