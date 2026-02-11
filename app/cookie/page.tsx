import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export const metadata = {
  title: "Cookie Policy - Rotella.com",
  description: "Leggi la Cookie Policy di Rotella.com. Come utilizziamo i cookie, quali tipi usiamo e come puoi gestire le tue preferenze.",
  openGraph: {
    title: "Cookie Policy - Rotella.com",
    description: "Leggi la Cookie Policy di Rotella.com. Come utilizziamo i cookie.",
    url: "https://rotella.com/cookie",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cookie Policy - Rotella.com",
    description: "Leggi la Cookie Policy di Rotella.com.",
  },
  alternates: {
    canonical: "https://rotella.com/cookie",
  },
};

export default function CookiePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-4xl mx-auto px-4 lg:px-10 py-16">
        <h1 className="text-4xl md:text-5xl font-black mb-6">Cookie Policy</h1>
        <p className="text-muted-foreground mb-12">
          Ultimo aggiornamento: 8 Febbraio 2026
        </p>

        <div className="prose prose-lg max-w-none space-y-8">
          <section>
            <h2 className="text-2xl font-black mb-4">1. Cosa sono i Cookie</h2>
            <p className="text-muted-foreground leading-relaxed">
              I cookie sono piccoli file di testo che vengono memorizzati sul tuo dispositivo (computer, 
              tablet o smartphone) quando visiti un sito web. Vengono utilizzati per记住 le tue preferenze, 
              analizzare il traffico e personalizzare la tua esperienza.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">2. Tipi di Cookie Utilizzati</h2>
            
            <h3 className="text-xl font-bold mb-3 mt-6">Cookie Essenziali</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Questi cookie sono necessari per il funzionamento del sito e non possono essere disattivati. 
              Memorizzano le tue preferenze di sessione e mantengono il login attivo.
            </p>
            <table className="w-full border-collapse border border-border rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-3 font-bold border-r border-border">Nome</th>
                  <th className="text-left p-3 font-bold border-r border-border">Scopo</th>
                  <th className="text-left p-3 font-bold">Durata</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-r border-border">session</td>
                  <td className="p-3 border-r border-border">Mantiene la sessione utente</td>
                  <td className="p-3">Sessione</td>
                </tr>
                <tr>
                  <td className="p-3 border-r border-border">auth_token</td>
                  <td className="p-3 border-r border-border">Autenticazione utente</td>
                  <td className="p-3">7 giorni</td>
                </tr>
              </tbody>
            </table>

            <h3 className="text-xl font-bold mb-3 mt-8">Cookie Funzionali</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Questi cookie memorizzano le tue preferenze per migliorare la tua esperienza, come la 
              lingua o la visualizzazione dark/light mode.
            </p>
            <table className="w-full border-collapse border border-border rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-3 font-bold border-r border-border">Nome</th>
                  <th className="text-left p-3 font-bold border-r border-border">Scopo</th>
                  <th className="text-left p-3 font-bold">Durata</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-r border-border">theme</td>
                  <td className="p-3 border-r border-border">Preferenza tema (chiaro/scuro)</td>
                  <td className="p-3">1 anno</td>
                </tr>
                <tr>
                  <td className="p-3 border-r border-border">language</td>
                  <td className="p-3 border-r border-border">Preferenza lingua</td>
                  <td className="p-3">1 anno</td>
                </tr>
                <tr>
                  <td className="p-3 border-r border-border">view_mode</td>
                  <td className="p-3 border-r border-border">Preferenza vista marketplace</td>
                  <td className="p-3">1 anno</td>
                </tr>
              </tbody>
            </table>

            <h3 className="text-xl font-bold mb-3 mt-8">Cookie Analitici</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Questi cookie ci aiutano a capire come gli utenti utilizzano il sito per migliorarlo. 
              Non raccolgono informazioni che ti identificano personalmente.
            </p>
            <table className="w-full border-collapse border border-border rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-3 font-bold border-r border-border">Nome</th>
                  <th className="text-left p-3 font-bold border-r border-border">Scopo</th>
                  <th className="text-left p-3 font-bold">Durata</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-r border-border">_ga</td>
                  <td className="p-3 border-r border-border">Google Analytics</td>
                  <td className="p-3">2 anni</td>
                </tr>
                <tr>
                  <td className="p-3 border-r border-border">_gid</td>
                  <td className="p-3 border-r border-border">Google Analytics</td>
                  <td className="p-3">24 ore</td>
                </tr>
              </tbody>
            </table>

            <h3 className="text-xl font-bold mb-3 mt-8">Cookie di Marketing</h3>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Questi cookie vengono utilizzati per mostrarti pubblicità pertinente in base ai tuoi interessi. 
              Vengono utilizzati solo se acconsenti esplicitamente.
            </p>
            <table className="w-full border-collapse border border-border rounded-xl overflow-hidden">
              <thead>
                <tr className="bg-muted">
                  <th className="text-left p-3 font-bold border-r border-border">Nome</th>
                  <th className="text-left p-3 font-bold border-r border-border">Scopo</th>
                  <th className="text-left p-3 font-bold">Durata</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-3 border-r border-border">_fbp</td>
                  <td className="p-3 border-r border-border">Facebook Pixel</td>
                  <td className="p-3">3 mesi</td>
                </tr>
                <tr>
                  <td className="p-3 border-r border-border">ads/ga-audiences</td>
                  <td className="p-3 border-r border-border">Google Ads</td>
                  <td className="p-3">Sessione</td>
                </tr>
              </tbody>
            </table>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">3. Gestione dei Cookie</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Puoi gestire i cookie in diversi modi:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li>
                <strong>Tramite banner cookie:</strong> Quando visiti il sito per la prima volta, 
                vedrai un banner che ti permette di accettare o rifiutare i cookie non essenziali.
              </li>
              <li>
                <strong>Tramite impostazioni del browser:</strong> Puoi configurare il tuo browser 
                per accettare, rifiutare o eliminare i cookie. Tuttavia, questo potrebbe influire 
                sulla funzionalità del sito.
              </li>
              <li>
                <strong>Modifiche in qualsiasi momento:</strong> Puoi cambiare le tue preferenze 
                sui cookie in qualsiasi momento visitando questa pagina o modificando le impostazioni 
                del tuo browser.
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">4. Cookie di Terze Parti</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Utilizziamo servizi di terze parti che possono impostare i propri cookie. Questi servizi 
              includono:
            </p>
            <ul className="list-disc pl-6 text-muted-foreground space-y-2">
              <li><strong>Google Analytics:</strong> per analizzare il traffico del sito</li>
              <li><strong>Google Ads:</strong> per scopi pubblicitari</li>
              <li><strong>Facebook Pixel:</strong> per scopi pubblicitari</li>
            </ul>
            <p className="text-muted-foreground leading-relaxed mt-4">
              Per maggiori informazioni su come queste terze parti utilizzano i cookie, consulta le 
              rispettive privacy policy:
            </p>
            <ul className="list-none text-muted-foreground space-y-2 mt-4">
              <li>
                <a href="https://policies.google.com/technologies/cookies" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Google Cookie Policy
                </a>
              </li>
              <li>
                <a href="https://www.facebook.com/policy/cookies/" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Facebook Cookie Policy
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">5. Disattivazione dei Cookie</h2>
            <p className="text-muted-foreground leading-relaxed mb-4">
              Se disattivi i cookie, alcune funzionalità del sito potrebbero non funzionare correttamente. 
              Ecco come gestire i cookie nei browser più comuni:
            </p>
            <ul className="list-none text-muted-foreground space-y-2">
              <li>
                <a href="https://support.google.com/chrome/answer/95647" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Chrome
                </a>
              </li>
              <li>
                <a href="https://support.mozilla.org/en-US/kb/enable-and-disable-cookies-website-preferences" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Firefox
                </a>
              </li>
              <li>
                <a href="https://support.apple.com/guide/safari/manage-cookies-sfri11481/mac" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Safari
                </a>
              </li>
              <li>
                <a href="https://support.microsoft.com/en-us/topic/enable-and-disable-cookies-in-microsoft-edge-341b518d-b90d-6554-e0a1-8e3e617746d9" className="text-primary font-bold hover:underline" target="_blank" rel="noopener noreferrer">
                  Edge
                </a>
              </li>
            </ul>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">6. Modifiche a questa Policy</h2>
            <p className="text-muted-foreground leading-relaxed">
              Possiamo aggiornare questa Cookie Policy periodicamente. Le modifiche verranno pubblicate 
              su questa pagina. Ti consigliamo di controllare regolarmente per rimanere informato 
              su come utilizziamo i cookie.
            </p>
          </section>

          <section>
            <h2 className="text-2xl font-black mb-4">7. Contatti</h2>
            <p className="text-muted-foreground leading-relaxed">
              Per domande sui cookie o su questa Cookie Policy, contattaci all&apos;indirizzo{" "}
              <a href="mailto:info@rotella.com" className="text-primary font-bold hover:underline">
                info@rotella.com
              </a>
              . Per maggiori informazioni su come proteggiamo i tuoi dati, consulta la nostra{" "}
              <Link href="/privacy" className="text-primary font-bold hover:underline">
                Privacy Policy
              </Link>
              .
            </p>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
