import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Termini e Condizioni - Rotella.com",
  description: "Leggi i Termini e Condizioni di Rotella.com. Informazioni sulla registrazione, annunci, comportamento degli utenti e responsabilità del marketplace del pattinaggio.",
  openGraph: {
    title: "Termini e Condizioni - Rotella.com",
    description: "Leggi i Termini e Condizioni di Rotella.com. Informazioni sulla registrazione, annunci e comportamento degli utenti.",
    url: "https://rotella.com/termini",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Termini e Condizioni - Rotella.com",
    description: "Leggi i Termini e Condizioni di Rotella.com.",
  },
  alternates: {
    canonical: "https://rotella.com/termini",
  },
};

export default function TerminiPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-4xl mx-auto px-4 lg:px-10 py-16">
        <h1 className="text-4xl md:text-5xl font-black mb-6">Termini e Condizioni</h1>
        <p className="text-muted-foreground mb-12">
          Ultimo aggiornamento: 8 Febbraio 2026
        </p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-black mb-4">1. Accettazione dei Termini</h2>
            <p className="text-muted-foreground leading-relaxed">
              Utilizzando Rotella.com, accetti questi Termini e Condizioni. Se non sei d&apos;accordo, 
              non utilizzare il sito. Ci riserviamo il diritto di modificare questi termini in qualsiasi 
              momento. L&apos;uso continuato del sito dopo le modifiche costituisce accettazione dei nuovi termini.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">2. Registrazione Account</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Per utilizzare alcune funzionalità del sito, devi registrare un account. Sei responsabile 
              di mantenere la riservatezza delle tue credenziali e di tutte le attività che avvengono 
              sotto il tuo account.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Devi avere almeno 18 anni per registrarti</li>
              <li>Devi fornire informazioni accurate e complete</li>
              <li>Non puoi creare più di un account senza autorizzazione</li>
              <li>Non puoi cedere il tuo account a terzi</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">3. Annunci e Contenuti</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Gli utenti possono pubblicare annunci per vendere prodotti relativi al pattinaggio. 
              Sei responsabile del contenuto che pubblichi.
            </p>
            <p className="font-bold mb-2">È vietato pubblicare:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Prodotti falsi o contraffatti</li>
              <li>Articoli rubati o di provenienza illecita</li>
              <li>Prodotti illegali o pericolosi</li>
              <li>Articoli non pertinenti al pattinaggio</li>
              <li>Contenuti offensivi, discriminatori o violenti</li>
              <li>Informazioni false o fuorvianti</li>
              <li>Fotografie che non rappresentano il prodotto</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">4. Condizioni di Vendita</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Rotella.com funge da intermediario tra acquirenti e venditori. Non partecipiamo direttamente 
              alle transazioni.
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Le transazioni avvengono direttamente tra acquirente e venditore</li>
              <li>Rotella.com non è responsabile per prodotti non consegnati o difettosi</li>
              <li>Si consiglia di incontrarsi di persona per ispezionare il prodotto</li>
              <li>Utilizzare metodi di pagamento tracciabili</li>
              <li>Richiedere sempre ricevuta del pagamento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">5. Comportamento degli Utenti</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Tutti gli utenti devono comportarsi in modo rispettoso e professionale.
            </p>
            <p className="font-bold mb-2">È vietato:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Contattare gli utenti per offrire servizi commerciali non autorizzati</li>
              <li>Harassare, minacciare o abusare di altri utenti</li>
              <li>Manipolare il sistema di recensioni</li>
              <li>Cancellare o modificare gli annunci di altri utenti</li>
              <li>Utilizzare bot o script automatizzati</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">6. Recensioni e Feedback</h2>
            <p className="text-muted-foreground leading-relaxed">
              Gli utenti possono lasciare recensioni dopo una transazione completata. Le recensioni 
              devono essere oneste e basate su esperienze reali. È vietato lasciare recensioni false, 
              minacciate o ingiuste. Ci riserviamo il diritto di rimuovere recensioni che violano queste regole.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">7. Protezione della Dati Personali</h2>
            <p className="text-muted-foreground leading-relaxed">
              La tua privacy è importante per noi. Per informazioni su come raccogliamo, utilizziamo e 
              proteggiamo i tuoi dati, consulta la nostra{" "}
              <a href="/privacy" className="text-primary font-bold hover:underline">
                Privacy Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">8. Proprietà Intellettuale</h2>
            <p className="text-muted-foreground leading-relaxed">
              Tutti i contenuti del sito (testi, immagini, loghi, design) sono di proprietà di Rotella.com 
              o dei suoi licenziatari. Non è consentito utilizzare, copiare o modificare questi contenuti 
              senza autorizzazione.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">9. Limitazione di Responsabilità</h2>
            <p className="text-muted-foreground leading-relaxed">
              Rotella.com non è responsabile per danni diretti, indiretti, incidentali o consequenziali 
              derivanti dall&apos;uso del sito. Il sito è fornito &quot;così com&apos;è&quot; senza garanzie 
              di alcun tipo.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">10. Risoluzione delle Controversie</h2>
            <p className="text-muted-foreground leading-relaxed">
              In caso di controversia tra utenti, incoraggiamo una risoluzione amichevole. Se questo non 
              è possibile, le parti devono rivolgersi alle autorità competenti. Rotella.com può fornire 
              assistenza ma non è arbitro delle controversie.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">11. Risoluzione del Contratto</h2>
            <p className="text-muted-foreground leading-relaxed">
              Ci riserviamo il diritto di sospendere o cancellare account che violano questi Termini e 
              Condizioni. Gli utenti possono cancellare il proprio account in qualsiasi momento.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">12. Legge Applicabile</h2>
            <p className="text-muted-foreground leading-relaxed">
              Questi Termini e Condizioni sono regolati dalla legge italiana. In caso di controversia, 
              il foro competente è quello di Milano.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">13. Contatti</h2>
            <p className="text-muted-foreground leading-relaxed">
              Per domande su questi Termini e Condizioni, contattaci all&apos;indirizzo 
              <a href="mailto:info@rotella.com" className="text-primary font-bold hover:underline">
                info@rotella.com
              </a>
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
