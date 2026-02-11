"use client";

import { useState } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function ContattiPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  const faqs = [
    {
      question: "Come posso pubblicare un annuncio?",
      answer: "Registrati gratuitamente, clicca su 'Pubblica annuncio' e segui il wizard guidato per inserire foto, descrizione e prezzo.",
    },
    {
      question: "È sicuro comprare su Rotella.com?",
      answer: "Sì, utilizziamo sistemi di verifica e protezione. Consigliamo sempre di controllare il profilo del venditore e, se possibile, di ritirare di persona.",
    },
    {
      question: "Quanto costa pubblicare un annuncio?",
      answer: "La pubblicazione di annunci è completamente gratuita. Puoi anche pagare per promuovere il tuo annuncio e aumentarne la visibilità.",
    },
    {
      question: "Posso modificare il mio annuncio?",
      answer: "Sì, puoi modificare il tuo annuncio in qualsiasi momento dalla sezione 'I miei annunci' nella tua dashboard.",
    },
    {
      question: "Come posso cancellare il mio account?",
      answer: "Puoi cancellare il tuo account dalla sezione 'Profilo' nella tua dashboard. L'operazione è irreversibile.",
    },
    {
      question: "Cosa faccio se ho trovato una truffa?",
      answer: "Segnala subito l'annuncio e l'utente usando il pulsante 'Segnala'. Contatta anche il supporto per assistenza.",
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Header />

      <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-16">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-black mb-4">Contattaci</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Siamo qui per aiutarti. Compila il modulo o usa le informazioni qui sotto per contattarci.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          <div>
            <h2 className="text-2xl font-black mb-6">Invia un messaggio</h2>
            {submitted ? (
              <div className="bg-green-50 dark:bg-green-900/20 border-2 border-green-200 dark:border-green-800 rounded-2xl p-8 text-center">
                <span className="material-symbols-outlined text-5xl text-green-500 mb-4">check_circle</span>
                <h3 className="text-xl font-black mb-2">Messaggio inviato!</h3>
                <p className="text-muted-foreground">
                  Grazie per averci contattato. Ti risponderemo al più presto.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
                    Nome completo
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20"
                    placeholder="Il tuo nome"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
                    Email
                  </label>
                  <input
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20"
                    placeholder="La tua email"
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
                    Oggetto
                  </label>
                  <select
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    className="w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20"
                  >
                    <option value="">Seleziona un argomento</option>
                    <option value="assistenza">Assistenza tecnica</option>
                    <option value="truffa">Segnalazione truffa</option>
                    <option value="commerciali">Informazioni commerciali</option>
                    <option value="feedback">Feedback e suggerimenti</option>
                    <option value="altro">Altro</option>
                  </select>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-bold uppercase text-muted-foreground tracking-widest">
                    Messaggio
                  </label>
                  <textarea
                    required
                    rows={6}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full bg-muted border-none rounded-xl py-4 px-6 focus:ring-2 focus:ring-primary/20 resize-none"
                    placeholder="Descrivi la tua richiesta..."
                  />
                </div>

                <button
                  type="submit"
                  className="w-full bg-primary text-white py-4 rounded-xl font-black shadow-lg shadow-primary/20 hover:bg-primary/90 transition-colors"
                >
                  Invia Messaggio
                </button>
              </form>
            )}
          </div>

          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-black mb-6">Informazioni di contatto</h2>
              <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
                <div className="flex items-start gap-4">
                  <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl text-primary">email</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Email</p>
                    <a href="mailto:info@rotella.com" className="text-primary hover:underline">
                      info@rotella.com
                    </a>
                    <p className="text-sm text-muted-foreground mt-1">Rispondiamo entro 24 ore</p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl text-primary">location_on</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Sede</p>
                    <p className="text-muted-foreground">
                      Via Pattinaggio 123<br />
                      20121 Milano, Italia
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="size-12 bg-primary/10 rounded-xl flex items-center justify-center shrink-0">
                    <span className="material-symbols-outlined text-2xl text-primary">schedule</span>
                  </div>
                  <div>
                    <p className="font-bold text-lg">Orario supporto</p>
                    <p className="text-muted-foreground">
                      Lun - Ven: 9:00 - 18:00<br />
                      Sab - Dom: Chiuso
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h2 className="text-2xl font-black mb-6">Seguici sui social</h2>
              <div className="bg-card border border-border rounded-2xl p-8">
                <div className="grid grid-cols-2 gap-4">
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
                  >
                    <span className="material-symbols-outlined text-3xl text-primary">public</span>
                    <span className="font-bold">Facebook</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
                  >
                    <span className="material-symbols-outlined text-3xl text-pink-600">camera_alt</span>
                    <span className="font-bold">Instagram</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
                  >
                    <span className="material-symbols-outlined text-3xl text-sky-500">tag</span>
                    <span className="font-bold">TikTok</span>
                  </a>
                  <a
                    href="#"
                    className="flex items-center gap-3 p-4 bg-muted rounded-xl hover:bg-muted/80 transition-colors"
                  >
                    <span className="material-symbols-outlined text-3xl text-red-600">play_circle</span>
                    <span className="font-bold">YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        <section>
          <h2 className="text-3xl font-black text-center mb-12">Domande Frequenti</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {faqs.map((faq, index) => (
              <div key={index} className="bg-card border border-border rounded-2xl p-6">
                <h3 className="font-black text-lg mb-2">{faq.question}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
}
