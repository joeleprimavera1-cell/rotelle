import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contattaci - Rotella.com",
  description: "Contatta il supporto di Rotella.com. Trova informazioni di contatto, invia un messaggio o leggi le domande frequenti. Siamo qui per aiutarti.",
  openGraph: {
    title: "Contattaci - Rotella.com",
    description: "Contatta il supporto di Rotella.com. Informazioni di contatto e FAQ.",
    url: "https://rotella.com/contatti",
    siteName: "Rotella.com",
    locale: "it_IT",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Contattaci - Rotella.com",
    description: "Contatta il supporto di Rotella.com.",
  },
  alternates: {
    canonical: "https://rotella.com/contatti",
  },
};

export default function ContattiLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
