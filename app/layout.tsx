import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Rotella.com - Marketplace del Pattinaggio",
  description: "Compra e vendi attrezzatura di pattinaggio usata e nuova",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="it">
      <body>{children}</body>
    </html>
  );
}
