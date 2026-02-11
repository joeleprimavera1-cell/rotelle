import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { BRANDS } from "@/lib/constants";

export const metadata = {
  title: "Guida alle Taglie - Rotella.com",
  description: "Guida completa alle taglie di pattini. Tabelle di conversione EU/IT/UK/US per marchi come Edea, Risport, Rollerblade. Consigli per misurare il piede.",
  openGraph: {
    title: "Guida alle Taglie - Rotella.com",
    description: "Guida completa alle taglie di pattini. Tabelle di conversione per tutti i marchi.",
    url: "https://rotella.com/guida-taglie",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Guida alle Taglie - Rotella.com",
    description: "Guida completa alle taglie di pattini.",
  },
  alternates: {
    canonical: "https://rotella.com/guida-taglie",
  },
};

const sizeCharts = [
  {
    category: "Pattini Artistico",
    brand: "Edea",
    chart: [
      { eu: "35", it: "2.5", uk: "2.5", us: "4", cm: "21.5" },
      { eu: "36", it: "3.0", uk: "3.0", us: "5", cm: "22.0" },
      { eu: "37", it: "3.5", uk: "3.5", us: "5.5", cm: "22.5" },
      { eu: "38", it: "4.0", uk: "4.0", us: "6", cm: "23.0" },
      { eu: "39", it: "4.5", uk: "4.5", us: "6.5", cm: "23.5" },
      { eu: "40", it: "5.0", uk: "5.0", us: "7", cm: "24.0" },
      { eu: "41", it: "5.5", uk: "5.5", us: "7.5", cm: "24.5" },
      { eu: "42", it: "6.0", uk: "6.0", us: "8", cm: "25.0" },
      { eu: "43", it: "6.5", uk: "6.5", us: "8.5", cm: "25.5" },
      { eu: "44", it: "7.0", uk: "7.0", us: "9", cm: "26.0" },
    ],
  },
  {
    category: "Pattini Artistico",
    brand: "Risport",
    chart: [
      { eu: "35", it: "2.5", uk: "2.5", us: "4", cm: "21.5" },
      { eu: "36", it: "3.0", uk: "3.0", us: "5", cm: "22.0" },
      { eu: "37", it: "3.5", uk: "3.5", us: "5.5", cm: "22.5" },
      { eu: "38", it: "4.0", uk: "4.0", us: "6", cm: "23.0" },
      { eu: "39", it: "4.5", uk: "4.5", us: "6.5", cm: "23.5" },
      { eu: "40", it: "5.0", uk: "5.0", us: "7", cm: "24.0" },
      { eu: "41", it: "5.5", uk: "5.5", us: "7.5", cm: "24.5" },
      { eu: "42", it: "6.0", uk: "6.0", us: "8", cm: "25.0" },
      { eu: "43", it: "6.5", uk: "6.5", us: "8.5", cm: "25.5" },
      { eu: "44", it: "7.0", uk: "7.0", us: "9", cm: "26.0" },
    ],
  },
  {
    category: "Speed / Inline",
    brand: "Rollerblade / Powerslide",
    chart: [
      { eu: "35", it: "3", uk: "2", us: "4", cm: "22" },
      { eu: "36", it: "4", uk: "3", us: "5", cm: "22.5" },
      { eu: "37", it: "4.5", uk: "3.5", us: "5.5", cm: "23" },
      { eu: "38", it: "5", uk: "4", us: "6", cm: "23.5" },
      { eu: "39", it: "5.5", uk: "4.5", us: "6.5", cm: "24" },
      { eu: "40", it: "6", uk: "5", us: "7", cm: "24.5" },
      { eu: "41", it: "6.5", uk: "5.5", us: "7.5", cm: "25" },
      { eu: "42", it: "7", uk: "6", us: "8", cm: "25.5" },
      { eu: "43", it: "7.5", uk: "6.5", us: "8.5", cm: "26" },
      { eu: "44", it: "8", uk: "7", us: "9", cm: "26.5" },
      { eu: "45", it: "8.5", uk: "7.5", us: "9.5", cm: "27" },
    ],
  },
  {
    category: "Speed / Inline",
    brand: "Bont / Luigino",
    chart: [
      { eu: "35", it: "220", uk: "2.5", us: "4", cm: "21.5" },
      { eu: "36", it: "225", uk: "3", us: "5", cm: "22" },
      { eu: "37", it: "230", uk: "3.5", us: "5.5", cm: "22.5" },
      { eu: "38", it: "235", uk: "4", us: "6", cm: "23" },
      { eu: "39", it: "240", uk: "4.5", us: "6.5", cm: "23.5" },
      { eu: "40", it: "245", uk: "5", us: "7", cm: "24" },
      { eu: "41", it: "250", uk: "5.5", us: "7.5", cm: "24.5" },
      { eu: "42", it: "255", uk: "6", us: "8", cm: "25" },
      { eu: "43", it: "260", uk: "6.5", us: "8.5", cm: "25.5" },
      { eu: "44", it: "265", uk: "7", us: "9", cm: "26" },
      { eu: "45", it: "270", uk: "7.5", us: "9.5", cm: "26.5" },
    ],
  },
];

export default function GuidaTaglie() {
  return (
    <>
      <Header />
      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16 pb-24">
        <div className="max-w-3xl mx-auto space-y-12">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-black tracking-tight">
              Guida alle Taglie
            </h1>
            <p className="text-muted-foreground text-lg">
              Trova la taglia perfetta per i tuoi pattini. Ricorda che le misure possono variare tra marchi e modelli.
            </p>
          </div>

          <div className="bg-primary/5 border-l-4 border-primary p-6 rounded-r-xl">
            <div className="flex items-start gap-4">
              <span className="material-symbols-outlined text-3xl text-primary">info</span>
              <div>
                <h3 className="font-black text-lg mb-2">Consigli Importanti</h3>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Misura il piede alla fine della giornata, quando è leggermente più gonfio</li>
                  <li>• I pattini artistico devono essere aderenti ma non dolorosi</li>
                  <li>• Per pattini inline, considera uno spazio di 5-10mm in punta</li>
                  <li>• Controlla sempre la guida taglie specifica del brand che ti interessa</li>
                  <li>• Se sei indeciso tra due taglie, scegli la più grande e usa plantari o calze più spesse</li>
                </ul>
              </div>
            </div>
          </div>

          <div className="space-y-8">
            <h2 className="text-3xl font-black">Tabelle di Conversione</h2>

            {sizeCharts.map((section, idx) => (
              <div key={idx} className="bg-card border border-border rounded-2xl p-6 space-y-6">
                <div className="border-b border-border pb-4">
                  <span className="text-sm text-muted-foreground">{section.category}</span>
                  <h3 className="text-2xl font-black">{section.brand}</h3>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-border">
                        <th className="text-left py-3 px-4 font-black text-muted-foreground">EU</th>
                        <th className="text-left py-3 px-4 font-black text-muted-foreground">IT</th>
                        <th className="text-left py-3 px-4 font-black text-muted-foreground">UK</th>
                        <th className="text-left py-3 px-4 font-black text-muted-foreground">US</th>
                        <th className="text-left py-3 px-4 font-black text-muted-foreground">CM</th>
                      </tr>
                    </thead>
                    <tbody>
                      {section.chart.map((row, rowIdx) => (
                        <tr key={rowIdx} className="border-b border-border last:border-0 hover:bg-muted/50 transition-colors">
                          <td className="py-3 px-4 font-black">{row.eu}</td>
                          <td className="py-3 px-4">{row.it}</td>
                          <td className="py-3 px-4">{row.uk}</td>
                          <td className="py-3 px-4">{row.us}</td>
                          <td className="py-3 px-4 font-mono">{row.cm}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            ))}
          </div>

          <div className="bg-muted border border-border rounded-2xl p-8 space-y-6">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-3xl text-primary">straighten</span>
              <h2 className="text-2xl font-black">Come Misurare il Piede</h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h3 className="font-black flex items-center gap-2">
                  <span className="bg-primary text-white size-8 rounded-full flex items-center justify-center text-sm">1</span>
                  Prepara il foglio
                </h3>
                <p className="text-muted-foreground">
                  Posiziona un foglio di carta su una superficie piana e rigida. Assicurati che il foglio non scivoli.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-black flex items-center gap-2">
                  <span className="bg-primary text-white size-8 rounded-full flex items-center justify-center text-sm">2</span>
                  Appoggia il piede
                </h3>
                <p className="text-muted-foreground">
                  Metti il piede sul foglio con il tallone contro il muro o un oggetto dritto.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-black flex items-center gap-2">
                  <span className="bg-primary text-white size-8 rounded-full flex items-center justify-center text-sm">3</span>
                  Traccia il contorno
                </h3>
                <p className="text-muted-foreground">
                  Con una matita, traccia il contorno del piede mantenendo la matita in posizione verticale.
                </p>
              </div>

              <div className="space-y-4">
                <h3 className="font-black flex items-center gap-2">
                  <span className="bg-primary text-white size-8 rounded-full flex items-center justify-center text-sm">4</span>
                  Misura
                </h3>
                <p className="text-muted-foreground">
                  Misura la distanza dal tallone alla punta più lunga. Aggiungi 5-10mm per i pattini inline.
                </p>
              </div>
            </div>
          </div>

          <div className="text-center space-y-4 pt-8 border-t border-border">
            <h2 className="text-2xl font-black">Hai ancora dubbi?</h2>
            <p className="text-muted-foreground">
              Contatta il venditore dell'annuncio che ti interessa. Chiedi sempre le misure interne dello stivaletto prima di acquistare!
            </p>
            <a
              href="/marketplace"
              className="inline-block bg-primary text-white font-black py-4 px-8 rounded-xl hover:scale-105 transition-all"
            >
              Vai al Marketplace
            </a>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}
