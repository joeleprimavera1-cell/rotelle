import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Consigli anti-truffa - Rotella.com",
  description: "Guida alla sicurezza su Rotella.com. Scopri come riconoscere e proteggersi dalle truffe online. Consigli per comprare e vendere in sicurezza.",
  openGraph: {
    title: "Consigli anti-truffa - Rotella.com",
    description: "Guida alla sicurezza su Rotella.com. Scopri come riconoscere e proteggersi dalle truffe online.",
    url: "https://rotella.com/sicurezza",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Consigli anti-truffa - Rotella.com",
    description: "Guida alla sicurezza su Rotella.com. Scopri come riconoscere e proteggersi dalle truffe online.",
  },
  alternates: {
    canonical: "https://rotella.com/sicurezza",
  },
};

export default function SicurezzaPage() {
  const redFlags = [
    {
      icon: "warning",
      title: "Prezzo troppo basso",
      description: "Se un prezzo sembra troppo bello per essere vero, probabilmente lo è. Fai ricerche sui prezzi di mercato.",
    },
    {
      icon: "credit_card_off",
      title: "Richiesta di pagamento non tracciabile",
      description: "Non pagare mai con bonifici su carte prepagate, ricariche o criptovalute. Usa metodi tracciabili.",
    },
    {
      icon: "link_off",
      title: "Rifiuto di incontro/videochiamata",
      description: "Se il venditore rifiuta di mostrare il prodotto in video o di incontrarsi, è un segnale di allarme.",
    },
    {
      icon: "block",
      title: "Pressione per chiudere velocemente",
      description: "Attenzione a chi ti spinge a chiudere subito minacciando di vendere ad altri.",
    },
    {
      icon: "public_off",
      title: "Nessuna storia o feedback",
      description: "Diffida di utenti con zero feedback, senza foto profilo o appena registrati.",
    },
    {
      icon: "location_off",
      title: "Località generica o inesistente",
      description: "Se il venditore non vuole specificare la città precisa o fornisce indicazioni vaghe, diffida.",
    },
  ];

  const tips = [
    {
      icon: "verified_user",
      title: "Verifica il profilo",
      description: "Controlla che il venditore abbia badge di verifica (email, telefono) e recensioni positive.",
    },
    {
      icon: "chat",
      title: "Usa la chat interna",
      description: "Tieni sempre le conversazioni sulla piattaforma per avere traccia dei messaggi.",
    },
    {
      icon: "photo_camera",
      title: "Chiedi foto aggiuntive",
      description: "Non esitare a chiedere foto da diverse angolazioni o di dettagli specifici.",
    },
    {
      icon: "handshake",
      title: "Preferisci il ritiro a mano",
      description: "Se possibile, ritira il prodotto di persona per controllarlo prima di pagare.",
    },
    {
      icon: "payments",
      title: "Pagamento tracciabile",
      description: "Usa PayPal, carta di credito o bonifico bancario. Richiedi sempre ricevuta.",
    },
    {
      icon: "description",
      title: "Crea un contratto",
      description: "Per oggetti di valore, crea una semplice ricevuta con descrizione e prezzo del prodotto.",
    },
    {
      icon: "group",
      title: "Non andare da solo",
      description: "Se ritiri di persona, porta con te un amico o un familiare.",
    },
    {
      icon: "report",
      title: "Segnala il problema",
      description: "Se sospetti una truffa, segnala subito l&apos;annuncio e contatta il supporto.",
    },
  ];

  const paymentMethods = [
    { name: "PayPal", status: "consigliato", icon: "paid", color: "green" },
    { name: "Carta di credito/debito", status: "consigliato", icon: "credit_card", color: "green" },
    { name: "Bonifico bancario", status: "ok", icon: "account_balance", color: "blue" },
    { name: "Contanti (ritiro a mano)", status: "ok", icon: "payments", color: "blue" },
    { name: "Postepay/Ricariche", status: "sconsigliato", icon: "credit_card_off", color: "red" },
    { name: "Criptovalute", status: "sconsigliato", icon: "currency_bitcoin", color: "red" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16">
        <div className="max-w-3xl mx-auto">
          <div className="flex items-center gap-3 mb-4">
            <span className="material-symbols-outlined text-5xl text-amber-500">shield</span>
            <h1 className="text-4xl md:text-5xl font-black">Consigli anti-truffa</h1>
          </div>
          <p className="text-xl text-muted-foreground mb-12">
            Compra e vendi in sicurezza seguendo queste linee guida
          </p>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined text-red-500">dangerous</span>
              Campanelli d&apos;allarme
            </h2>
            <p className="text-muted-foreground mb-8">
              Fai attenzione a questi segnali che potrebbero indicare una truffa:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {redFlags.map((flag, index) => (
                <div key={index} className="bg-red-50 dark:bg-red-900/20 border-2 border-red-200 dark:border-red-800 rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 bg-red-100 dark:bg-red-900/40 text-red-600 dark:text-red-400 rounded-xl flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">{flag.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-black text-lg mb-2">{flag.title}</h3>
                      <p className="text-sm text-muted-foreground">{flag.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6 flex items-center gap-3">
              <span className="material-symbols-outlined text-green-500">verified</span>
              Come proteggersi
            </h2>
            <p className="text-muted-foreground mb-8">
              Segui questi consigli per comprare e vendere in sicurezza:
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {tips.map((tip, index) => (
                <div key={index} className="bg-card border border-border rounded-2xl p-6">
                  <div className="flex items-start gap-4">
                    <div className="size-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center shrink-0">
                      <span className="material-symbols-outlined text-2xl">{tip.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-black text-lg mb-2">{tip.title}</h3>
                      <p className="text-sm text-muted-foreground">{tip.description}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">Metodi di pagamento</h2>
            <p className="text-muted-foreground mb-8">
              Quali metodi usare e quali evitare:
            </p>
            <div className="space-y-3">
              {paymentMethods.map((method, index) => (
                <div
                  key={index}
                  className={`flex items-center gap-4 p-4 rounded-xl ${
                    method.status === "consigliato"
                      ? "bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800"
                      : method.status === "ok"
                      ? "bg-primary/5 dark:bg-primary/10 border border-primary/30 dark:border-primary"
                      : "bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800"
                  }`}
                >
                  <span className="material-symbols-outlined text-2xl">{method.icon}</span>
                  <div className="flex-1">
                    <p className="font-black">{method.name}</p>
                  </div>
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${
                      method.status === "consigliato"
                        ? "bg-green-500 text-white"
                        : method.status === "ok"
                        ? "bg-primary text-primary-foreground"
                        : "bg-red-500 text-white"
                    }`}
                  >
                    {method.status}
                  </span>
                </div>
              ))}
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">Cosa fare se sei stato truffato</h2>
            <div className="bg-amber-50 dark:bg-amber-900/20 border-2 border-amber-200 dark:border-amber-800 rounded-3xl p-8">
              <ol className="space-y-4">
                <li className="flex gap-4">
                  <span className="size-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-black shrink-0">
                    1
                  </span>
                  <div>
                    <p className="font-bold mb-1">Segnala subito l&apos;annuncio e l&apos;utente</p>
                    <p className="text-sm text-muted-foreground">
                      Usa la funzione di segnalazione per bloccare l&apos;utente e proteggere la community.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="size-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-black shrink-0">
                    2
                  </span>
                  <div>
                    <p className="font-bold mb-1">Contatta la tua banca</p>
                    <p className="text-sm text-muted-foreground">
                      Se hai pagato con carta o bonifico, contatta immediatamente la tua banca per bloccare il pagamento.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="size-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-black shrink-0">
                    3
                  </span>
                  <div>
                    <p className="font-bold mb-1">Fai una denuncia</p>
                    <p className="text-sm text-muted-foreground">
                      Contatta le forze dell&apos;ordine (Carabinieri o Polizia) per fare una denuncia formale.
                    </p>
                  </div>
                </li>
                <li className="flex gap-4">
                  <span className="size-8 bg-amber-500 text-white rounded-full flex items-center justify-center font-black shrink-0">
                    4
                  </span>
                  <div>
                    <p className="font-bold mb-1">Contatta il supporto</p>
                    <p className="text-sm text-muted-foreground">
                      Scrivi al nostro supporto per ricevere assistenza e fornire tutte le informazioni.
                    </p>
                  </div>
                </li>
              </ol>
            </div>
          </section>

          <section className="text-center">
            <div className="bg-primary/5 rounded-3xl p-12">
              <h2 className="text-3xl font-black mb-4">Hai trovato una truffa?</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Segnala subito l&apos;annuncio per proteggere la community. Il tuo aiuto è prezioso!
              </p>
              <a
                href="/contatti"
                className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-black shadow-lg shadow-primary/20"
              >
                Segnala una truffa
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
