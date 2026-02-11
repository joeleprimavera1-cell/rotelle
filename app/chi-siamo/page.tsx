import Header from "@/components/Header";
import Footer from "@/components/Footer";

export const metadata = {
  title: "Chi siamo - Rotella.com",
  description: "Scopri la storia di Rotella.com, la nostra missione e il team. Il marketplace italiano del pattinaggio fondato da appassionati per la community.",
  openGraph: {
    title: "Chi siamo - Rotella.com",
    description: "Scopri la storia di Rotella.com, la nostra missione e il team. Il marketplace italiano del pattinaggio.",
    url: "https://rotella.com/chi-siamo",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chi siamo - Rotella.com",
    description: "Scopri la storia di Rotella.com, la nostra missione e il team.",
  },
  alternates: {
    canonical: "https://rotella.com/chi-siamo",
  },
};

export default function ChiSiamoPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-black mb-6">Chi siamo</h1>
          <p className="text-xl text-muted-foreground mb-12">
            La nostra missione è connettere la community del pattinaggio italiana
          </p>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">La nostra storia</h2>
            <div className="prose prose-lg text-muted-foreground">
              <p className="mb-4">
                Rotella.com è nato nel 2024 da un gruppo di appassionati di pattinaggio che 
                hanno notato una lacuna nel mercato italiano: mancava una piattaforma dedicata 
                esclusivamente al mondo del pattinaggio, dall&apos;artistico al freeride, 
                dal derby allo skateboard.
              </p>
              <p className="mb-4">
                Abbiamo creato questa piattaforma per dare a tutti gli skaters italiani un 
                posto dove comprare e vendere attrezzatura usata in modo sicuro, facile e 
                veloce. Ogni giorno lavoriamo per migliorare l&apos;esperienza dei nostri utenti.
              </p>
              <p>
                Oggi Rotella.com è la più grande community di pattinaggio in Italia, con migliaia 
                di annunci pubblicati ogni mese e una community attiva e supportiva.
              </p>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">La nostra missione</h2>
            <div className="bg-card border border-border rounded-3xl p-8 space-y-6">
              <div className="flex items-start gap-4">
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl text-primary">eco</span>
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1">Sostenibilità</h3>
                  <p className="text-muted-foreground">
                    Promuoviamo il riutilizzo dell&apos;attrezzatura usata, riducendo gli sprechi e 
                    dando una seconda vita a pattini e accessori.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl text-primary">group</span>
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1">Community</h3>
                  <p className="text-muted-foreground">
                    Costruiamo una community di appassionati dove tutti possono confrontarsi, 
                    scambiarsi consigli e condividere la passione per il pattinaggio.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl text-primary">shield</span>
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1">Sicurezza</h3>
                  <p className="text-muted-foreground">
                    Implementiamo sistemi di verifica e protezione per garantire transazioni 
                    sicure e proteggere i nostri utenti.
                  </p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl text-primary">accessibility_new</span>
                </div>
                <div>
                  <h3 className="font-black text-lg mb-1">Accessibilità</h3>
                  <p className="text-muted-foreground">
                    Rendiamo il pattinaggio accessibile a tutti, permettendo di trovare attrezzatura 
                    di qualità a prezzi equi.
                  </p>
                </div>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">Il team</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="size-32 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground">
                    person
                  </span>
                </div>
                <h3 className="font-black text-lg mb-1">Marco R.</h3>
                <p className="text-primary font-bold mb-2">Founder & CEO</p>
                <p className="text-sm text-muted-foreground">
                  Ex pattinatore artistico agonista, ora dedica la sua vita a promuovere lo sport in Italia.
                </p>
              </div>
              <div className="text-center">
                <div className="size-32 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground">
                    person
                  </span>
                </div>
                <h3 className="font-black text-lg mb-1">Giulia B.</h3>
                <p className="text-primary font-bold mb-2">CTO</p>
                <p className="text-sm text-muted-foreground">
                  Appassionata di tecnologia e roller derby, costruisce la piattaforma passo dopo passo.
                </p>
              </div>
              <div className="text-center">
                <div className="size-32 bg-muted rounded-full mx-auto mb-4 flex items-center justify-center">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground">
                    person
                  </span>
                </div>
                <h3 className="font-black text-lg mb-1">Alessandro F.</h3>
                <p className="text-primary font-bold mb-2">Community Manager</p>
                <p className="text-sm text-muted-foreground">
                  Esperto di inline skating, cura la relazione con la community e il supporto utenti.
                </p>
              </div>
            </div>
          </section>

          <section className="mb-16">
            <h2 className="text-3xl font-black mb-6">I numeri di Rotella.com</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <p className="text-4xl font-black text-primary mb-2">50K+</p>
                <p className="text-sm text-muted-foreground uppercase font-bold">Utenti registrati</p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <p className="text-4xl font-black text-primary mb-2">25K+</p>
                <p className="text-sm text-muted-foreground uppercase font-bold">Annunci pubblicati</p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <p className="text-4xl font-black text-primary mb-2">18K+</p>
                <p className="text-sm text-muted-foreground uppercase font-bold">Vendite completate</p>
              </div>
              <div className="bg-card border border-border rounded-2xl p-6 text-center">
                <p className="text-4xl font-black text-primary mb-2">4.8★</p>
                <p className="text-sm text-muted-foreground uppercase font-bold">Rating medio</p>
              </div>
            </div>
          </section>

          <section className="text-center">
            <div className="bg-primary/5 rounded-3xl p-12">
              <h2 className="text-3xl font-black mb-4">Unisciti a noi!</h2>
              <p className="text-muted-foreground mb-8 max-w-xl mx-auto">
                Stiamo cercando persone appassionate di pattinaggio per far crescere la community. 
                Contattaci se vuoi collaborare!
              </p>
              <a
                href="/contatti"
                className="inline-block bg-primary text-white px-8 py-4 rounded-xl font-black shadow-lg shadow-primary/20"
              >
                Contattaci
              </a>
            </div>
          </section>
        </div>
      </div>

      <Footer />
    </div>
  );
}
