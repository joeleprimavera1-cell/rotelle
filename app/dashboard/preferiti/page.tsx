"use client";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { useFavorites } from "@/context/FavoritesContext";
import Link from "next/link";

export default function FavoritesPage() {
  const { favorites, favoriteProducts, loading } = useFavorites();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="max-w-[1280px] mx-auto px-4 lg:px-10 py-8">
        <div className="mb-8">
          <h1 className="text-4xl font-black mb-2">I tuoi Preferiti</h1>
          <p className="text-muted-foreground">
            {favorites.length === 0
              ? "Non hai ancora salvato nessun annuncio"
              : `${favorites.length} ${favorites.length === 1 ? "annuncio salvato" : "annunci salvati"}`}
          </p>
        </div>

        {loading ? (
          <div className="text-center py-24">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
            <p className="text-muted-foreground mt-4">Caricamento preferiti...</p>
          </div>
        ) : favorites.length === 0 ? (
          <div className="text-center py-24 bg-card rounded-3xl border border-border">
            <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4 block">
              favorite_border
            </span>
            <h2 className="text-2xl font-black mb-2">Nessun preferito</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              Salva gli annunci che ti interessano premendo sull'icona del cuore per trovarli facilmente in seguito.
            </p>
            <Link
              href="/marketplace"
              className="inline-flex items-center gap-2 bg-primary text-white px-8 py-4 rounded-xl font-black hover:bg-primary/90 transition-colors"
            >
              <span className="material-symbols-outlined">search</span>
              Esplora Annunci
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {favoriteProducts.map((product: any) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
