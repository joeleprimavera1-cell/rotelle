import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Tariffe e Promozioni - Rotella.com",
  description: "Scopri le tariffe di Rotella.com. Promozioni per i tuoi annunci, pacchetti crediti e piani negozio. Vendi più velocemente con i nostri servizi a pagamento.",
  openGraph: {
    title: "Tariffe e Promozioni - Rotella.com",
    description: "Scopri le tariffe di Rotella.com. Promozioni per i tuoi annunci e piani negozio.",
    url: "https://rotella.com/tariffe",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tariffe e Promozioni - Rotella.com",
    description: "Scopri le tariffe di Rotella.com.",
  },
  alternates: {
    canonical: "https://rotella.com/tariffe",
  },
};

export default function TariffePage() {
  const promotions = [
    {
      id: "evidenza-24h",
      name: "In Evidenza 24h",
      description: "Il tuo annuncio appare in cima alla lista e nella home per 24 ore",
      price: 2.99,
      features: ["Posizione top in lista", "Badge 'In Evidenza'", "Mostrato in homepage", "Aumento visualizzazioni"],
    },
    {
      id: "evidenza-3gg",
      name: "In Evidenza 3 giorni",
      description: "Massima visibilità per 3 giorni consecutivi",
      price: 5.99,
      features: [
        "Posizione top in lista",
        "Badge 'In Evidenza'",
        "Mostrato in homepage",
        "Mostrato in ricerca",
        "Aumento visualizzazioni",
      ],
      popular: true,
    },
    {
      id: "evidenza-7gg",
      name: "In Evidenza 7 giorni",
      description: "Visibilità massima per un'intera settimana",
      price: 9.99,
      features: [
        "Posizione top in lista",
        "Badge 'In Evidenza'",
        "Mostrato in homepage",
        "Mostrato in ricerca",
        "Priorità in categoria",
        "Notifica ai follower",
      ],
    },
    {
      id: "galleria",
      name: "Galleria Premium",
      description: "Il tuo annuncio nella sezione galleria premium",
      price: 4.99,
      features: [
        "Mostrato in galleria premium",
        "Badge 'Galleria'",
        "Foto ingrandibili",
        "Posizione premium",
      ],
    },
    {
      id: "urgente",
      name: "Urgente",
      description: "Badge urgente per vendere più velocemente",
      price: 1.99,
      features: ["Badge 'Urgente'", "Posizione prioritaria", "Attenzione immediata"],
    },
    {
      id: "rilancio",
      name: "Rilancio",
      description: "Porta il tuo annuncio in cima alla lista",
      price: 0.99,
      features: ["Posizione top in lista", "Data aggiornata", "Visibilità rinnovata"],
    },
  ];

  const creditsPackages = [
    {
      id: "credits-5",
      name: "Pack 5 Rilanci",
      credits: 5,
      price: 3.99,
      saving: 20,
    },
    {
      id: "credits-10",
      name: "Pack 10 Rilanci",
      credits: 10,
      price: 6.99,
      saving: 30,
      popular: true,
    },
    {
      id: "credits-mix",
      name: "Pack Mix",
      credits: 10,
      price: 12.99,
      saving: 35,
      features: ["5 Rilanci", "3 Urgenti", "2 Gallerie"],
    },
  ];

  const shopPlans = [
    {
      id: "shop-basic",
      name: "Basic",
      price: 0,
      description: "Ideale per venditori occasionali",
      features: [
        "10 annunci attivi",
        "Pubblicazione gratuita",
        "Chat interna",
        "Feedback sistema",
        "Supporto base",
      ],
    },
    {
      id: "shop-pro",
      name: "Pro",
      price: 29.99,
      period: "mese",
      description: "Per venditori professionisti",
      features: [
        "50 annunci attivi",
        "Tutte le promozioni scontate",
        "Badge 'Negozio'",
        "Analytics avanzate",
        "Supporto prioritario",
        "Profili multipli",
      ],
      popular: true,
    },
    {
      id: "shop-premium",
      name: "Premium",
      price: 79.99,
      period: "mese",
      description: "Per negozi e professionisti",
      features: [
        "Annunci illimitati",
        "Promozioni gratuite illimitate",
        "Badge 'Negozio Premium'",
        "Analytics complete",
        "API access",
        "Supporto VIP 24/7",
        "Logo personalizzato",
        "Dominio personalizzato",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Tariffe e Promozioni</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Promuovi i tuoi annunci e vendi più velocemente con i nostri servizi a pagamento
          </p>
        </div>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-12">Promozioni Annunci</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {promotions.map((promo) => (
              <div
                key={promo.id}
                className={`bg-card border-2 rounded-3xl p-8 relative overflow-hidden ${
                  promo.popular
                    ? "border-primary shadow-xl"
                    : "border-border hover:border-primary/50 transition-all"
                }`}
              >
                {promo.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-white px-4 py-2 text-xs font-bold uppercase tracking-wider">
                    Più popolare
                  </div>
                )}
                <div>
                  <h3 className="text-xl font-black mb-2">{promo.name}</h3>
                  <p className="text-muted-foreground text-sm mb-6">{promo.description}</p>
                  <div className="flex items-baseline gap-1 mb-6">
                    <span className="text-4xl font-black">€{promo.price.toFixed(2)}</span>
                    <span className="text-muted-foreground">una tantum</span>
                  </div>
                  <ul className="space-y-3 mb-8">
                    {promo.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-3 text-sm">
                        <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                  <button className="w-full py-4 rounded-xl font-bold transition-colors bg-primary text-white hover:bg-primary/90">
                    Attiva ora
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-4">Pacchetti Crediti</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Acquista crediti da utilizzare per rilanciare i tuoi annunci quando vuoi
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {creditsPackages.map((pkg) => (
              <div
                key={pkg.id}
                className={`bg-card border-2 rounded-3xl p-8 relative ${
                  pkg.popular ? "border-primary shadow-xl" : "border-border"
                }`}
              >
                {pkg.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-white px-4 py-2 text-xs font-bold uppercase tracking-wider">
                    Più venduto
                  </div>
                )}
                <h3 className="text-xl font-black mb-2">{pkg.name}</h3>
                {pkg.features && (
                  <div className="flex flex-wrap gap-2 mb-4">
                    {pkg.features.map((feature, index) => (
                      <span key={index} className="px-3 py-1 bg-primary/10 text-primary rounded-full text-xs font-bold">
                        {feature}
                      </span>
                    ))}
                  </div>
                )}
                <div className="flex items-baseline gap-1 mb-4">
                  <span className="text-4xl font-black">€{pkg.price.toFixed(2)}</span>
                  <span className="text-muted-foreground">
                    {pkg.credits > 0 ? `(€${(pkg.price / pkg.credits).toFixed(2)}/credit)` : ""}
                  </span>
                </div>
                {pkg.saving && (
                  <div className="inline-block px-3 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-bold mb-6">
                    Risparmia il {pkg.saving}%
                  </div>
                )}
                <button className="w-full py-4 rounded-xl font-bold transition-colors bg-primary text-white hover:bg-primary/90">
                  Acquista ora
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="mb-20">
          <h2 className="text-3xl font-black text-center mb-4">Piani Negozio</h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Trasforma la tua passione in un business con i nostri piani dedicati ai negozi
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {shopPlans.map((plan) => (
              <div
                key={plan.id}
                className={`bg-card border-2 rounded-3xl p-8 relative overflow-hidden ${
                  plan.popular ? "border-primary shadow-xl" : "border-border"
                }`}
              >
                {plan.popular && (
                  <div className="absolute top-0 right-0 bg-primary text-white px-4 py-2 text-xs font-bold uppercase tracking-wider">
                    Consigliato
                  </div>
                )}
                <h3 className="text-xl font-black mb-2">{plan.name}</h3>
                <p className="text-muted-foreground text-sm mb-6">{plan.description}</p>
                <div className="flex items-baseline gap-1 mb-6">
                  {plan.price === 0 ? (
                    <span className="text-4xl font-black">Gratis</span>
                  ) : (
                    <>
                      <span className="text-4xl font-black">€{plan.price.toFixed(2)}</span>
                      <span className="text-muted-foreground">/{plan.period}</span>
                    </>
                  )}
                </div>
                <ul className="space-y-3 mb-8">
                  {plan.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-3 text-sm">
                      <span className="material-symbols-outlined text-green-500 text-lg">check_circle</span>
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <button className="w-full py-4 rounded-xl font-bold transition-colors bg-primary text-white hover:bg-primary/90">
                  {plan.price === 0 ? "Inizia gratis" : "Abbonati ora"}
                </button>
              </div>
            ))}
          </div>
        </section>

        <section className="text-center">
          <div className="bg-primary/5 rounded-3xl p-12 max-w-3xl mx-auto">
            <h2 className="text-3xl font-black mb-4">Domande frequenti</h2>
            <div className="text-left space-y-4">
              <div className="bg-card rounded-xl p-4">
                <p className="font-bold mb-2">Posso pagare per promuovere un annuncio gratuito?</p>
                <p className="text-sm text-muted-foreground">
                  Sì! Tutti gli annunci, gratuiti o a pagamento, possono essere promossi con i nostri servizi.
                </p>
              </div>
              <div className="bg-card rounded-xl p-4">
                <p className="font-bold mb-2">Posso cancellare un abbonamento Negozio?</p>
                <p className="text-sm text-muted-foreground">
                  Sì, puoi cancellare in qualsiasi momento. L&apos;abbonamento rimarrà attivo fino alla fine del periodo pagato.
                </p>
              </div>
              <div className="bg-card rounded-xl p-4">
                <p className="font-bold mb-2">I crediti scadono?</p>
                <p className="text-sm text-muted-foreground">
                  No, i crediti non hanno scadenza e possono essere utilizzati quando vuoi.
                </p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
