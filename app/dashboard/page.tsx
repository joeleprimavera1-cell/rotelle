"use client";

import { useState } from "react";
import { useAuth } from "@/context/AuthContext";
import { useFavorites } from "@/context/FavoritesContext";
import { useRouter } from "next/navigation";
import { MOCK_PRODUCTS, MOCK_USERS } from "@/lib/constants";
import ProductCard from "@/components/ProductCard";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function DashboardPage() {
  const { user, loading } = useAuth();
  const { favorites } = useFavorites();
  const router = useRouter();
  const [activeSection, setActiveSection] = useState("overview");
  const [listingsTab, setListingsTab] = useState("active");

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
    return null;
  }

  const currentUser = MOCK_USERS["u1"];
  const userProducts = MOCK_PRODUCTS.filter((p) => p.sellerId === user.id);
  const activeListings = userProducts.filter((p) => p.status === "attivo");
  const soldListings = userProducts.filter((p) => p.status === "venduto");
  const archivedListings = userProducts.filter((p) => p.status === "archiviato");
  const totalViews = userProducts.reduce((sum, p) => sum + p.views, 0);

  const sidebarItems = [
    { id: "overview", icon: "dashboard", label: "Panoramica" },
    { id: "listings", icon: "inventory_2", label: "I miei annunci" },
    { id: "favorites", icon: "favorite", label: "Preferiti" },
    { id: "messages", icon: "chat", label: "Messaggi" },
    { id: "reviews", icon: "rate_review", label: "Recensioni" },
    { id: "profile", icon: "person", label: "Profilo" },
  ];

  const handleListingAction = (productId: string, action: string) => {
    console.log(`${action} per prodotto ${productId}`);
  };

  return (
    <>
      <Header />
      <div className="min-h-screen bg-gradient-to-b from-primary/5 to-background">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          <aside className="lg:w-64 shrink-0">
            <div className="bg-card border border-border rounded-xl p-4 sticky top-4">
              <nav className="space-y-1">
                {sidebarItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => setActiveSection(item.id)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                      activeSection === item.id
                        ? "bg-primary text-white"
                        : "hover:bg-muted/50"
                    }`}
                  >
                    <span className="material-symbols-outlined">{item.icon}</span>
                    <span>{item.label}</span>
                  </button>
                ))}
              </nav>

              <div className="mt-6 pt-6 border-t border-border">
                <button
                  onClick={() => router.push("/post")}
                  className="w-full bg-primary text-white py-3 rounded-xl font-bold shadow-lg shadow-primary/20 flex items-center justify-center gap-2"
                >
                  <span className="material-symbols-outlined">add_circle</span>
                  Pubblica Annuncio
                </button>
              </div>
            </div>
          </aside>

          <main className="flex-1 space-y-8">
            {activeSection === "overview" && (
              <div className="space-y-6">
                <div>
                  <h1 className="text-3xl font-black mb-2">
                    Benvenuto, {user.name}!
                  </h1>
                  <p className="text-muted-foreground">
                    Gestisci i tuoi annunci, messaggi e preferiti
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  <div className="bg-card border border-border rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-2xl">
                          ads_click
                        </span>
                      </div>
                      <div>
                        <p className="text-2xl font-black">{activeListings.length}</p>
                        <p className="text-sm text-muted-foreground">Annunci attivi</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="size-12 bg-green-500/10 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-green-500 text-2xl">
                          check_circle
                        </span>
                      </div>
                      <div>
                        <p className="text-2xl font-black">{soldListings.length}</p>
                        <p className="text-sm text-muted-foreground">Venduti</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="size-12 bg-primary/10 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-2xl">
                          mail
                        </span>
                      </div>
                      <div>
                        <p className="text-2xl font-black">3</p>
                        <p className="text-sm text-muted-foreground">Messaggi non letti</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <div className="flex items-center gap-4">
                      <div className="size-12 bg-amber-500/10 rounded-lg flex items-center justify-center">
                        <span className="material-symbols-outlined text-amber-500 text-2xl">
                          visibility
                        </span>
                      </div>
                      <div>
                        <p className="text-2xl font-black">{totalViews}</p>
                        <p className="text-sm text-muted-foreground">Visualizzazioni</p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div className="bg-card border border-border rounded-xl p-6">
                    <h2 className="text-xl font-black mb-4">Annunci recenti</h2>
                    <div className="space-y-3">
                      {activeListings.slice(0, 4).map((product) => (
                        <div key={product.id} className="flex items-center gap-3 p-3 bg-muted/30 rounded-xl">
                          <img src={product.imageUrl} alt={product.title} className="size-12 rounded-lg object-cover" />
                          <div className="flex-1 min-w-0">
                            <p className="font-bold truncate">{product.title}</p>
                            <p className="text-sm text-muted-foreground">€{product.price.toFixed(2)}</p>
                          </div>
                          <span className="text-xs text-muted-foreground">{product.views} viste</span>
                        </div>
                      ))}
                      {activeListings.length === 0 && (
                        <p className="text-center text-muted-foreground py-8">
                          Nessun annuncio attivo
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="bg-card border border-border rounded-xl p-6">
                    <h2 className="text-xl font-black mb-4">Attività recente</h2>
                    <div className="space-y-3">
                      <div className="flex items-start gap-3">
                        <div className="size-8 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/80 rounded-full flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-sm">mail</span>
                        </div>
                        <div>
                          <p className="font-bold">Nuovo messaggio da Giulia</p>
                          <p className="text-sm text-muted-foreground">2 ore fa</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="size-8 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-full flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-sm">check_circle</span>
                        </div>
                        <div>
                          <p className="font-bold">Pattini Edea venduti</p>
                          <p className="text-sm text-muted-foreground">Ieri</p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="size-8 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-full flex items-center justify-center shrink-0">
                          <span className="material-symbols-outlined text-sm">visibility</span>
                        </div>
                        <div>
                          <p className="font-bold">Il tuo annuncio ha 50 visualizzazioni</p>
                          <p className="text-sm text-muted-foreground">3 giorni fa</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeSection === "listings" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black">I miei annunci</h2>

                <div className="flex gap-2 border-b border-border">
                  <button
                    onClick={() => setListingsTab("active")}
                    className={`px-6 py-3 font-bold border-b-2 transition-all ${
                      listingsTab === "active"
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Attivi ({activeListings.length})
                  </button>
                  <button
                    onClick={() => setListingsTab("sold")}
                    className={`px-6 py-3 font-bold border-b-2 transition-all ${
                      listingsTab === "sold"
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Venduti ({soldListings.length})
                  </button>
                  <button
                    onClick={() => setListingsTab("archived")}
                    className={`px-6 py-3 font-bold border-b-2 transition-all ${
                      listingsTab === "archived"
                        ? "border-primary text-primary"
                        : "border-transparent text-muted-foreground hover:text-foreground"
                    }`}
                  >
                    Archiviati ({archivedListings.length})
                  </button>
                </div>

                {listingsTab === "active" && (
                  <>
                    {activeListings.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {activeListings.map((product) => (
                          <div key={product.id} className="bg-card border border-border rounded-xl overflow-hidden">
                            <img src={product.imageUrl} alt={product.title} className="w-full aspect-video object-cover" />
                            <div className="p-4 space-y-3">
                              <div>
                                <h3 className="font-bold truncate">{product.title}</h3>
                                <p className="text-2xl font-black text-primary">€{product.price.toFixed(2)}</p>
                              </div>
                              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                                <span className="material-symbols-outlined text-base">visibility</span>
                                <span>{product.views} visualizzazioni</span>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleListingAction(product.id, "edit")}
                                  className="flex-1 py-2 bg-muted rounded-lg font-bold text-sm hover:bg-muted/80"
                                >
                                  Modifica
                                </button>
                                <button
                                  onClick={() => handleListingAction(product.id, "sold")}
                                  className="flex-1 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-lg font-bold text-sm"
                                >
                                  Venduto
                                </button>
                                <button
                                  onClick={() => handleListingAction(product.id, "archive")}
                                  className="py-2 px-3 bg-muted rounded-lg font-bold text-sm hover:bg-muted/80"
                                >
                                  <span className="material-symbols-outlined">archive</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 bg-card border border-border rounded-xl">
                        <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                          inventory_2
                        </span>
                        <h3 className="text-xl font-black mb-2">Nessun annuncio attivo</h3>
                        <p className="text-muted-foreground mb-6">Inizia a vendere inserendo il tuo primo annuncio!</p>
                        <button
                          onClick={() => router.push("/post")}
                          className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20"
                        >
                          Pubblica Annuncio
                        </button>
                      </div>
                    )}
                  </>
                )}

                {listingsTab === "sold" && (
                  <>
                    {soldListings.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {soldListings.map((product) => (
                          <div key={product.id} className="bg-card border border-border rounded-xl overflow-hidden opacity-70">
                            <img src={product.imageUrl} alt={product.title} className="w-full aspect-video object-cover grayscale" />
                            <div className="p-4 space-y-3">
                              <div>
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="px-2 py-1 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded text-xs font-bold">VENDUTO</span>
                                </div>
                                <h3 className="font-bold truncate">{product.title}</h3>
                                <p className="text-2xl font-black text-primary">€{product.price.toFixed(2)}</p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleListingAction(product.id, "boost")}
                                  className="flex-1 py-2 bg-primary text-white rounded-lg font-bold text-sm"
                                >
                                  Rilancia
                                </button>
                                <button
                                  onClick={() => handleListingAction(product.id, "archive")}
                                  className="py-2 px-3 bg-muted rounded-lg font-bold text-sm hover:bg-muted/80"
                                >
                                  <span className="material-symbols-outlined">archive</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 bg-card border border-border rounded-xl">
                        <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                          check_circle
                        </span>
                        <h3 className="text-xl font-black mb-2">Nessun annuncio venduto</h3>
                        <p className="text-muted-foreground">I tuoi annunci venduti appariranno qui.</p>
                      </div>
                    )}
                  </>
                )}

                {listingsTab === "archived" && (
                  <>
                    {archivedListings.length > 0 ? (
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {archivedListings.map((product) => (
                          <div key={product.id} className="bg-card border border-border rounded-xl overflow-hidden opacity-60">
                            <img src={product.imageUrl} alt={product.title} className="w-full aspect-video object-cover grayscale" />
                            <div className="p-4 space-y-3">
                              <div>
                                <h3 className="font-bold truncate">{product.title}</h3>
                                <p className="text-lg font-bold text-muted-foreground">€{product.price.toFixed(2)}</p>
                              </div>
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleListingAction(product.id, "reactivate")}
                                  className="flex-1 py-2 bg-primary text-white rounded-lg font-bold text-sm"
                                >
                                  Riattiva
                                </button>
                                <button
                                  onClick={() => handleListingAction(product.id, "delete")}
                                  className="py-2 px-3 bg-red-100 dark:bg-red-900/30 text-red-700 dark:text-red-400 rounded-lg font-bold text-sm"
                                >
                                  <span className="material-symbols-outlined">delete</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    ) : (
                      <div className="text-center py-20 bg-card border border-border rounded-xl">
                        <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                          archive
                        </span>
                        <h3 className="text-xl font-black mb-2">Nessun annuncio archiviato</h3>
                        <p className="text-muted-foreground">Gli annunci archiviati appariranno qui.</p>
                      </div>
                    )}
                  </>
                )}
              </div>
            )}

            {activeSection === "favorites" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black">I miei preferiti</h2>
                {favorites.length > 0 ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {favorites.map((favId) => {
                      const product = MOCK_PRODUCTS.find((p) => p.id === favId);
                      return product ? <ProductCard key={favId} product={product} /> : null;
                    })}
                  </div>
                ) : (
                  <div className="text-center py-20 bg-card border border-border rounded-xl">
                    <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                      favorite_border
                    </span>
                    <h3 className="text-xl font-black mb-2">Nessun preferito</h3>
                    <p className="text-muted-foreground">Salva i tuoi annunci preferiti per trovarli facilmente!</p>
                  </div>
                )}
              </div>
            )}

            {activeSection === "messages" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black">Messaggi</h2>
                <div className="text-center py-20 bg-card border border-border rounded-xl">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                    chat_bubble_outline
                  </span>
                  <h3 className="text-xl font-black mb-2">Nessun messaggio</h3>
                  <p className="text-muted-foreground">I tuoi messaggi appariranno qui.</p>
                </div>
              </div>
            )}

            {activeSection === "reviews" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black">Le mie recensioni</h2>
                <div className="text-center py-20 bg-card border border-border rounded-xl">
                  <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                    rate_review
                  </span>
                  <h3 className="text-xl font-black mb-2">Nessuna recensione</h3>
                  <p className="text-muted-foreground">Le recensioni ricevute appariranno qui.</p>
                </div>
              </div>
            )}

            {activeSection === "profile" && (
              <div className="space-y-6">
                <h2 className="text-2xl font-black">Il mio profilo</h2>
                <div className="bg-card border border-border rounded-xl p-6">
                  <div className="flex items-center gap-6 mb-6">
                    <img
                      src={currentUser.avatar}
                      alt={currentUser.name}
                      className="size-24 rounded-2xl object-cover"
                    />
                    <div>
                      <h3 className="text-xl font-black">{currentUser.name}</h3>
                      <p className="text-muted-foreground">{currentUser.username}</p>
                    </div>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="text-muted-foreground">Email</span>
                      <span className="font-bold">{currentUser.email}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="text-muted-foreground">Località</span>
                      <span className="font-bold">{currentUser.location}</span>
                    </div>
                    <div className="flex justify-between items-center py-3 border-b border-border">
                      <span className="text-muted-foreground">Membro dal</span>
                      <span className="font-bold">{currentUser.memberSince}</span>
                    </div>
                    <div className="flex justify-between items-center py-3">
                      <span className="text-muted-foreground">Rating</span>
                      <span className="font-bold flex items-center gap-2">
                        <span className="text-amber-400">★</span> {currentUser.rating}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => router.push("/profile/u1")}
                    className="mt-6 w-full bg-primary text-white py-3 rounded-xl font-bold"
                  >
                    Vedi profilo pubblico
                  </button>
                </div>
              </div>
            )}
          </main>
        </div>
      </div>
    </div>
    <Footer />
  </>
);
}
