import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Privacy Policy - Rotella.com",
  description: "Leggi la Privacy Policy di Rotella.com. Come raccogliamo, utilizziamo e proteggiamo le tue informazioni personali. Trasparenza e rispetto della privacy.",
  openGraph: {
    title: "Privacy Policy - Rotella.com",
    description: "Leggi la Privacy Policy di Rotella.com. Come proteggiamo le tue informazioni personali.",
    url: "https://rotella.com/privacy",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy - Rotella.com",
    description: "Leggi la Privacy Policy di Rotella.com.",
  },
  alternates: {
    canonical: "https://rotella.com/privacy",
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-4xl mx-auto px-4 lg:px-10 py-16">
        <h1 className="text-4xl md:text-5xl font-black mb-6">Privacy Policy</h1>
        <p className="text-muted-foreground mb-12">
          Ultimo aggiornamento: 8 Febbraio 2026
        </p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-black mb-4">1. Introduzione</h2>
            <p className="text-muted-foreground leading-relaxed">
              Rotella.com (&quot;noi&quot;, &quot;ci&quot;, o &quot;nostro&quot;) si impegna a proteggere 
              la tua privacy. Questa Privacy Policy spiega come raccogliamo, utilizziamo e proteggiamo 
              le tue informazioni personali quando utilizzi il nostro sito web.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">2. Informazioni che Raccogliamo</h2>
            <p className="font-bold mb-2">Informazioni personali:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li>Nome, cognome, nome utente</li>
              <li>Indirizzo email</li>
              <li>Numero di telefono (se fornito)</li>
              <li>Indirizzo fisico (se fornito)</li>
              <li>Immagine del profilo</li>
              <li>Informazioni biografiche</li>
            </ul>
            <p className="font-bold mb-2">Informazioni di utilizzo:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li>Indirizzo IP</li>
              <li>Tipo di browser e dispositivo</li>
              <li>Pagine visitate e durata della visita</li>
              <li>Referrer URL</li>
              <li>Cookie e tecnologie simili</li>
            </ul>
            <p className="font-bold mb-2">Informazioni relative agli annunci:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Fotografie caricate</li>
              <li>Descrizioni degli annunci</li>
              <li>Messaggi scambiati</li>
              <li>Recensioni lasciate</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">3. Come Utilizziamo le Informazioni</h2>
            <p className="text-muted-foreground leading-relaxed">
              Utilizziamo le tue informazioni per:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Fornire, mantenere e migliorare i nostri servizi</li>
              <li>Creare e gestire il tuo account</li>
              <li>Permettere la pubblicazione di annunci</li>
              <li>Facilitare le comunicazioni tra utenti</li>
              <li>Invii notifiche e aggiornamenti (se acconsenti)</li>
              <li>Prevenire frodi e abusi</li>
              <li>Analizzare l&apos;utilizzo del sito per migliorarlo</li>
              <li>Rispondere a richieste di supporto</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">4. Condivisione delle Informazioni</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Non vendiamo le tue informazioni personali a terze parti. Possiamo condividere le tue 
              informazioni solo nelle seguenti circostanze:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>Con altri utenti come parte delle normali operazioni del sito (es. nome utente nelle recensioni)</li>
              <li>Con fornitori di servizi che ci aiutano a gestire il sito (es. hosting, email)</li>
              <li>Per rispettare la legge o rispondere a procedure legali</li>
              <li>Per proteggere i nostri diritti, proprietà o sicurezza</li>
              <li>Con il tuo consenso esplicito</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">5. Cookie</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Utilizziamo cookie e tecnologie simili per migliorare la tua esperienza. I cookie sono piccoli 
              file memorizzati sul tuo dispositivo.
            </p>
            <p className="font-bold mb-2">Tipi di cookie:</p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2 mb-4">
              <li><strong>Cookie essenziali:</strong> necessari per il funzionamento del sito</li>
              <li><strong>Cookie funzionali:</strong> ricordano le tue preferenze</li>
              <li><strong>Cookie analitici:</strong> ci aiutano a migliorare il sito</li>
              <li><strong>Cookie di marketing:</strong> utilizzati per scopi pubblicitari (se acconsenti)</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed">
              Puoi gestire le preferenze dei cookie nelle impostazioni del tuo browser. Per maggiori 
              informazioni, consulta la nostra{" "}
              <a href="/cookie" className="text-primary font-bold hover:underline">
                Cookie Policy
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">6. Sicurezza delle Informazioni</h2>
            <p className="text-muted-foreground leading-relaxed">
              Implementiamo misure di sicurezza adeguate per proteggere le tue informazioni personali da 
              accesso non autorizzato, alterazione o distruzione. Queste misure includono crittografia SSL, 
              firewall, e controlli di accesso. Tuttavia, nessun metodo di trasmissione su Internet o 
              archiviazione elettronica è completamente sicuro.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">7. I Tuoi Diritti</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Ai sensi del GDPR e della normativa italiana sulla privacy, hai i seguenti diritti:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li><strong>Diritto di accesso:</strong> richiedere una copia delle tue informazioni</li>
              <li><strong>Diritto di rettifica:</strong> chiedere la correzione di informazioni inesatte</li>
              <li><strong>Diritto di cancellazione:</strong> richiedere la cancellazione delle tue informazioni</li>
              <li><strong>Diritto di limitazione:</strong> limitare il modo in cui utilizziamo le tue informazioni</li>
              <li><strong>Diritto di opposizione:</strong> opporti al trattamento delle tue informazioni</li>
              <li><strong>Diritto alla portabilità:</strong> ricevere le tue informazioni in un formato strutturato</li>
              <li><strong>Diritto di revoca:</strong> revocare il consenso in qualsiasi momento</li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">8. Minori</h2>
            <p className="text-muted-foreground leading-relaxed">
              Non raccogliamo consapevolmente informazioni personali da minori di 18 anni. Se veniamo a 
              conoscenza di aver raccolto informazioni da un minore, le cancelleremo immediatamente.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">9. Modifiche a questa Privacy Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Possiamo aggiornare questa Privacy Policy di volta in volta. Ti informeremo di eventuali 
              modifiche significative tramite email o notifica sul sito. L&apos;uso continuato del sito 
              dopo le modifiche costituisce accettazione della nuova policy.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">10. Contatti</h2>
            <p className="text-muted-foreground leading-relaxed">
              Per domande su questa Privacy Policy o per esercitare i tuoi diritti, contattaci:
            </p>
            <ul className="list-none text-muted-foreground space-y-2 mt-4">
              <li>Email: <a href="mailto:info@rotella.com" className="text-primary font-bold hover:underline">info@rotella.com</a></li>
              <li>Indirizzo: Via Pattinaggio 123, Milano, Italia</li>
            </ul>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
