"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useRouter } from "next/navigation";
import { MOCK_PRODUCTS } from "@/lib/constants";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Link from "next/link";

export default function MyListingsPage() {
  const { user, loading } = useAuth();
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<"active" | "sold" | "archived">("active");

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="material-symbols-outlined text-4xl text-primary animate-spin">
            refresh
          </span>
          <p className="mt-4 text-muted-foreground">Caricamento...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    router.push("/login");
    return null;
  }

  // Filter user's products
  const userProducts = MOCK_PRODUCTS.filter((p) => p.sellerId === user.id);
  const activeListings = userProducts.filter((p) => p.status === "attivo");
  const soldListings = userProducts.filter((p) => p.status === "venduto");
  const archivedListings = userProducts.filter((p) => p.status === "archiviato");

  const currentListings =
    activeTab === "active" ? activeListings :
    activeTab === "sold" ? soldListings :
    archivedListings;

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-8">
          {/* Header */}
          <div className="mb-8">
            <h1 className="text-4xl font-black mb-2">I miei annunci</h1>
            <p className="text-muted-foreground">
              Gestisci i tuoi annunci attivi, venduti e archiviati
            </p>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-4 mb-8 border-b border-border">
            <button
              onClick={() => setActiveTab("active")}
              className={`pb-4 px-2 font-bold transition-all relative ${
                activeTab === "active"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Attivi ({activeListings.length})
              {activeTab === "active" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("sold")}
              className={`pb-4 px-2 font-bold transition-all relative ${
                activeTab === "sold"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Venduti ({soldListings.length})
              {activeTab === "sold" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
            <button
              onClick={() => setActiveTab("archived")}
              className={`pb-4 px-2 font-bold transition-all relative ${
                activeTab === "archived"
                  ? "text-primary"
                  : "text-muted-foreground hover:text-foreground"
              }`}
            >
              Archiviati ({archivedListings.length})
              {activeTab === "archived" && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary" />
              )}
            </button>
          </div>

          {/* Listings Grid */}
          {currentListings.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {currentListings.map((product) => (
                <div key={product.id} className="bg-card border border-border rounded-xl overflow-hidden group hover:shadow-lg transition-all">
                  <div className="relative">
                    <img
                      src={product.imageUrl}
                      alt={product.title}
                      className="w-full aspect-video object-cover"
                    />
                    {product.promoted && (
                      <div className="absolute top-3 left-3 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full">
                        In evidenza
                      </div>
                    )}
                  </div>
                  <div className="p-4 space-y-3">
                    <div>
                      <h3 className="font-bold truncate group-hover:text-primary transition-colors">
                        {product.title}
                      </h3>
                      <p className="text-2xl font-black text-primary">
                        €{product.price.toFixed(2)}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <span className="material-symbols-outlined text-base">visibility</span>
                      <span>{product.views} visualizzazioni</span>
                    </div>
                    <div className="flex gap-2 pt-2">
                      <Link
                        href={`/product/${product.id}`}
                        className="flex-1 text-center px-4 py-2 bg-primary/10 text-primary rounded-lg font-semibold hover:bg-primary/20 transition-colors"
                      >
                        Visualizza
                      </Link>
                      <button className="px-4 py-2 border border-border rounded-lg hover:bg-accent transition-colors">
                        <span className="material-symbols-outlined">more_vert</span>
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                inventory_2
              </span>
              <h3 className="text-xl font-bold mb-2">Nessun annuncio</h3>
              <p className="text-muted-foreground mb-6">
                {activeTab === "active" && "Non hai annunci attivi al momento"}
                {activeTab === "sold" && "Non hai ancora venduto nessun articolo"}
                {activeTab === "archived" && "Non hai annunci archiviati"}
              </p>
              <Link
                href="/post"
                className="inline-flex items-center gap-2 bg-primary text-white px-6 py-3 rounded-xl font-bold hover:bg-primary/90 transition-all"
              >
                <span className="material-symbols-outlined">add_circle</span>
                Pubblica annuncio
              </Link>
            </div>
          )}
        </div>
      </div>
      <Footer />
    </>
  );
}
