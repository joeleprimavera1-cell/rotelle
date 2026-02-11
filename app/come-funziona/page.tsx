import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Come funziona - Rotella.com",
  description: "Scopri come funziona Rotella.com, il marketplace italiano del pattinaggio. Vendi e compra attrezzatura in 3 semplici passi. Guida completa per venditori e acquirenti.",
  openGraph: {
    title: "Come funziona - Rotella.com",
    description: "Scopri come funziona Rotella.com, il marketplace italiano del pattinaggio. Vendi e compra attrezzatura in 3 semplici passi.",
    url: "https://rotella.com/come-funziona",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Come funziona - Rotella.com",
    description: "Scopri come funziona Rotella.com, il marketplace italiano del pattinaggio.",
  },
  alternates: {
    canonical: "https://rotella.com/come-funziona",
  },
};

export default function ComeFunzionaPage() {
  const steps = [
    {
      icon: "person_add",
      title: "1. Registrati",
      description: "Crea il tuo account gratuitamente e verifica la tua email per aumentare la fiducia degli altri utenti.",
    },
    {
      icon: "add_circle",
      title: "2. Pubblica",
      description: "Carica le foto, descrivi il tuo articolo e inseriscilo in pochi minuti. È completamente gratuito!",
    },
    {
      icon: "handshake",
      title: "3. Vendi",
      description: "Ricevi messaggi dagli interessati, concorda la modalità di consegna e ricevi il pagamento.",
    },
  ];

  const sellerTips = [
    {
      icon: "photo_camera",
      title: "Foto di qualità",
      description: "Carica foto chiare da diverse angolazioni. Più foto carichi, più attenzione riceverai.",
    },
    {
      icon: "edit",
      title: "Descrizione dettagliata",
      description: "Descrivi accuratamente lo stato, eventuali difetti e la storia del prodotto.",
    },
    {
      icon: "euro",
      title: "Prezzo competitivo",
      description: "Fai una ricerca sui prezzi di mercato. Un prezzo equato aumenta le possibilità di vendita.",
    },
    {
      icon: "speed",
      title: "Risposta rapida",
      description: "Rispondi velocemente ai messaggi. I venditori più attivi vendono di più.",
    },
  ];

  const buyerTips = [
    {
      icon: "verified_user",
      title: "Verifica il venditore",
      description: "Controlla il rating, le recensioni e se ha badge di verifica come Email o Telefono.",
    },
    {
      icon: "chat",
      title: "Fai domande",
      description: "Non esitare a chiedere foto aggiuntive o dettagli sullo stato del prodotto.",
    },
    {
      icon: "location_on",
      title: "Scegli la consegna",
      description: "Valuta se preferisci ritiro a mano per controllare di persona o la spedizione.",
    },
    {
      icon: "payments",
      title: "Pagamento sicuro",
      description: "Preferisci metodi di pagamento tracciabili e richiedi sempre ricevuta.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Come funziona Rotella.com</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Il marketplace italiano dedicato al mondo del pattinaggio. Vendi e compra attrezzatura in sicurezza.
          </p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-12">Vendi in 3 semplici passi</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {steps.map((step, index) => (
              <div key={index} className="bg-card border border-border rounded-3xl p-8 text-center shadow-lg hover:shadow-xl transition-shadow">
                <div className="size-20 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <span className="material-symbols-outlined text-4xl text-primary">{step.icon}</span>
                </div>
                <h3 className="text-2xl font-black mb-3">{step.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{step.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-4">Consigli per i Venditori</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Segui questi consigli per vendere più velocemente e al miglior prezzo
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {sellerTips.map((tip, index) => (
              <div key={index} className="bg-card border border-border rounded-2xl p-6">
                <div className="size-14 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/80 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-3xl">{tip.icon}</span>
                </div>
                <h3 className="font-black mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-4">Consigli per gli Acquirenti</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Compra in sicurezza seguendo queste linee guida
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {buyerTips.map((tip, index) => (
              <div key={index} className="bg-card border border-border rounded-2xl p-6">
                <div className="size-14 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center mb-4">
                  <span className="material-symbols-outlined text-3xl">{tip.icon}</span>
                </div>
                <h3 className="font-black mb-2">{tip.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{tip.description}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <div className="bg-primary/5 rounded-3xl p-12 text-center">
            <h2 className="text-3xl font-black mb-4">Pronto a iniziare?</h2>
            <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
              Unisciti a migliaia di appassionati di pattinaggio che già comprano e vendono su Rotella.com
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="/register"
                className="bg-primary text-white px-8 py-4 rounded-xl font-black shadow-lg shadow-primary/20 text-lg"
              >
                Registrati Gratis
              </a>
              <a
                href="/marketplace"
                className="bg-card border border-border px-8 py-4 rounded-xl font-black text-lg hover:bg-muted/50 transition-colors"
              >
                Sfoglia il Marketplace
              </a>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
