"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import { cn } from "@/lib/utils";

function PersonSchema({ user }: { user: any }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: user.name,
    alternateName: user.username,
    image: user.avatar,
    description: user.bio || "",
    url: `https://rotella.com/profile/${user.id}`,
    identifier: user.id,
    jobTitle: "Venditore su Rotella.com",
    worksFor: {
      "@type": "Organization",
      name: "Rotella.com",
      url: "https://rotella.com",
    },
    aggregateRating: user.reviewCount > 0 ? {
      "@type": "AggregateRating",
      ratingValue: user.rating,
      reviewCount: user.reviewCount,
      bestRating: 5,
      worstRating: 1,
    } : undefined,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function Profile() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [user, setUser] = useState<any>(null);
  const [userProducts, setUserProducts] = useState<any[]>([]);
  const [userReviews, setUserReviews] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("listings");
  const [showEditModal, setShowEditModal] = useState(false);
  const [editForm, setEditForm] = useState({
    name: "",
    bio: "",
    location: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!params?.id) return;

      try {
        const [userResponse, productsResponse, reviewsResponse] = await Promise.all([
          fetch(`/api/users/${params.id}`),
          fetch(`/api/products?userId=${params.id}&status=attivo`),
          fetch(`/api/users/${params.id}/reviews`),
        ]);

        const userData = await userResponse.json();
        const productsData = await productsResponse.json();
        const reviewsData = await reviewsResponse.json();

        setUser(userData);
        setUserProducts(productsData.products || []);
        setUserReviews(reviewsData || []);
        setEditForm({
          name: userData.name,
          bio: userData.bio || "",
          location: userData.location || "",
        });
      } catch (error) {
        console.error("Error fetching profile data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [params?.id]);

  const positiveReviews = userReviews.filter((r) => r.rating >= 4);
  const positivePercentage = userReviews.length > 0
    ? Math.round((positiveReviews.length / userReviews.length) * 100)
    : 0;

  const isOwnProfile = false;

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-muted-foreground">Caricamento profilo...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-black mb-4">Utente non trovato</h1>
          <Link href="/marketplace" className="text-primary">
            Torna al marketplace
          </Link>
        </div>
      </div>
    );
  }

  const handleSaveProfile = () => {
    setShowEditModal(false);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <PersonSchema user={user} />

      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4">
          <div className="bg-card rounded-3xl p-8 max-w-lg w-full max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-black mb-6">Modifica Profilo</h2>
            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-muted-foreground">Nome</label>
                <input
                  type="text"
                  value={editForm.name}
                  onChange={(e) => setEditForm({ ...editForm, name: e.target.value })}
                  className="w-full bg-muted border-none rounded-xl py-3 px-4"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-muted-foreground">Bio</label>
                <textarea
                  rows={4}
                  value={editForm.bio}
                  onChange={(e) => setEditForm({ ...editForm, bio: e.target.value })}
                  className="w-full bg-muted border-none rounded-xl py-3 px-4"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-bold uppercase text-muted-foreground">Località</label>
                <input
                  type="text"
                  value={editForm.location}
                  onChange={(e) => setEditForm({ ...editForm, location: e.target.value })}
                  className="w-full bg-muted border-none rounded-xl py-3 px-4"
                />
              </div>
              <div className="flex gap-4 pt-4">
                <button
                  onClick={() => setShowEditModal(false)}
                  className="flex-1 py-3 rounded-xl font-bold bg-muted hover:bg-muted/80"
                >
                  Annulla
                </button>
                <button
                  onClick={handleSaveProfile}
                  className="flex-1 py-3 rounded-xl font-bold bg-primary text-white"
                >
                  Salva
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="bg-card border-b border-border pt-12">
        <div className="max-w-[1280px] mx-auto px-4 lg:px-10 pb-12">
          <div className="flex flex-col md:flex-row gap-8 items-start">
            <div className="relative shrink-0">
              <img
                src={user.avatar}
                alt={user.name}
                className="size-32 md:size-40 rounded-[40px] object-cover border-4 border-card shadow-xl"
              />
              {user.isVerified && (
                <div className="absolute -bottom-2 -right-2 bg-primary text-white p-2 rounded-full border-4 border-card">
                  <span className="material-symbols-outlined text-lg filled-icon">
                    verified
                  </span>
                </div>
              )}
            </div>
            <div className="flex-1 space-y-4">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                  <h1 className="text-4xl font-black tracking-tight">
                    {user.name}
                  </h1>
                  <p className="text-primary font-bold">{user.username}</p>
                </div>
                <div className="flex gap-3">
                  {isOwnProfile ? (
                    <button
                      onClick={() => setShowEditModal(true)}
                      className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20"
                    >
                      Modifica Profilo
                    </button>
                  ) : (
                    <>
                      <button className="bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20">
                        Segui
                      </button>
                      <button className="bg-muted px-8 py-3 rounded-xl font-bold">
                        Messaggio
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-wrap gap-6">
                <div className="flex items-center gap-2">
                  <div className="flex gap-0.5 text-amber-400">
                    {[1, 2, 3, 4, 5].map((s) => (
                      <span
                        key={s}
                        className={cn(
                          "material-symbols-outlined text-lg",
                          s <= Math.round(user.ratingAvg || user.rating || 0) ? "filled-icon" : ""
                        )}
                      >
                        star
                      </span>
                    ))}
                  </div>
                  <span className="font-bold text-lg">{user.ratingAvg || user.rating || "N/A"}</span>
                  <span className="text-muted-foreground">
                    ({user.reviewCount} recensioni)
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-muted-foreground">
                  <span className="material-symbols-outlined">location_on</span>
                  <span>{user.location}</span>
                </div>
                <div className="flex items-center gap-1 text-sm font-bold text-muted-foreground">
                  <span className="material-symbols-outlined">calendar_today</span>
                  <span>
                    Membro dal{" "}
                    {new Date(user.createdAt).toLocaleDateString("it-IT", {
                      month: "long",
                      year: "numeric",
                    })}
                  </span>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                {user.emailVerified && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full text-sm font-bold">
                    <span className="material-symbols-outlined text-sm">email</span>
                    Email verificata
                  </div>
                )}
                {user.phoneVerified && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/80 rounded-full text-sm font-bold">
                    <span className="material-symbols-outlined text-sm">phone</span>
                    Telefono verificato
                  </div>
                )}
                {user.isTopSeller && (
                  <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-400 rounded-full text-sm font-bold">
                    <span className="material-symbols-outlined text-sm">military_tech</span>
                    Venditore Top
                  </div>
                )}
              </div>

              <p className="text-muted-foreground max-w-2xl leading-relaxed font-medium">
                {user.bio}
              </p>

              <div className="flex gap-8 pt-4 border-t border-border">
                <div>
                  <p className="text-2xl font-black">{user.productsCount || 0}</p>
                  <p className="text-sm text-muted-foreground uppercase font-bold tracking-wider">Annunci attivi</p>
                </div>
                <div>
                  <p className="text-2xl font-black">{user.soldCount || 0}</p>
                  <p className="text-sm text-muted-foreground uppercase font-bold tracking-wider">Venduti</p>
                </div>
                <div>
                  <p className="text-2xl font-black">{user.reviewCount || 0}</p>
                  <p className="text-sm text-muted-foreground uppercase font-bold tracking-wider">Feedback</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-[1280px] mx-auto px-4 lg:px-10 flex gap-10">
          <button
            onClick={() => setActiveTab("listings")}
            className={`pb-4 text-sm font-black uppercase tracking-widest border-b-2 transition-all ${
              activeTab === "listings"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground"
            }`}
          >
            Annunci ({userProducts.length})
          </button>
          <button
            onClick={() => setActiveTab("reviews")}
            className={`pb-4 text-sm font-black uppercase tracking-widest border-b-2 transition-all ${
              activeTab === "reviews"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground"
            }`}
          >
            Recensioni ({userReviews.length})
          </button>
          <button
            onClick={() => setActiveTab("about")}
            className={`pb-4 text-sm font-black uppercase tracking-widest border-b-2 transition-all ${
              activeTab === "about"
                ? "border-primary text-primary"
                : "border-transparent text-muted-foreground"
            }`}
          >
            Informazioni
          </button>
        </div>
      </div>

      <main className="max-w-[1280px] mx-auto px-4 lg:px-10 py-12">
        {activeTab === "listings" && (
          <>
            {userProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {userProducts.map((product) => {
                  const images = product.images?.map((img: any) => img.url) || [];
                  const productWithImages = {
                    ...product,
                    imageUrl: images[0] || product.imageUrl,
                    images: images,
                    seller: user,
                  };
                  return (
                    <ProductCard key={product.id} product={productWithImages} />
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-20">
                <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                  inventory_2
                </span>
                <h3 className="text-2xl font-black mb-2">Nessun annuncio</h3>
                <p className="text-muted-foreground">
                  {isOwnProfile ? "Inizia a vendere inserendo il tuo primo annuncio!" : "Questo venditore non ha annunci attivi al momento."}
                </p>
                {isOwnProfile && (
                  <button
                    onClick={() => router.push("/post")}
                    className="mt-6 bg-primary text-white px-8 py-3 rounded-xl font-bold shadow-lg shadow-primary/20"
                  >
                    Inserisci Annuncio
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {activeTab === "reviews" && (
          <>
            {userReviews.length > 0 ? (
              <>
                <div className="max-w-3xl space-y-8 mb-12">
                  {userReviews.map((review) => {
                    const reviewer = review.fromUser;
                    const product = review.product;
                    return (
                      <div
                        key={review.id}
                        className="bg-card p-8 rounded-3xl border border-border shadow-sm flex gap-6"
                      >
                        <img
                          src={reviewer?.avatar || "https://via.placeholder.com/64"}
                          className="size-16 rounded-2xl object-cover shrink-0"
                          alt={reviewer?.name}
                        />
                        <div className="flex-1 space-y-2">
                          <div className="flex items-center justify-between">
                            <h4 className="font-black text-lg">{reviewer?.name}</h4>
                            <span className="text-xs text-muted-foreground font-bold uppercase">
                              {new Date(review.createdAt).toLocaleDateString("it-IT", {
                                day: "numeric",
                                month: "long",
                                year: "numeric",
                              })}
                            </span>
                          </div>
                          <div className="flex gap-0.5 text-amber-400">
                            {[1, 2, 3, 4, 5].map((s) => (
                              <span
                                key={s}
                                className={cn(
                                  "material-symbols-outlined text-sm",
                                  s <= review.rating ? "filled-icon" : ""
                                )}
                              >
                                star
                              </span>
                            ))}
                          </div>
                          <p className="text-muted-foreground font-medium">{review.comment}</p>
                          {product && (
                            <div className="flex items-center gap-3 pt-2 border-t border-border mt-3">
                              <img src={product.images?.[0]?.url || product.imageUrl || "https://via.placeholder.com/48"} alt={product.title} className="size-12 rounded-lg object-cover" />
                              <div className="text-sm">
                                <p className="font-bold">{product.title}</p>
                                <p className="text-muted-foreground">€{product.price.toFixed(2)}</p>
                              </div>
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>

                <div className="bg-card p-10 rounded-[40px] border border-border shadow-sm">
                  <h3 className="text-xl font-black mb-6">Statistiche Feedback</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <p className="text-3xl font-black text-primary">{user.rating}</p>
                      <p className="text-sm text-muted-foreground uppercase font-bold">Media</p>
                    </div>
                  <div className="text-center">
                    <p className="text-3xl font-black text-green-500">{positivePercentage}%</p>
                    <p className="text-sm text-muted-foreground uppercase font-bold">Positivi</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-black">{userReviews.length}</p>
                    <p className="text-sm text-muted-foreground uppercase font-bold">Totali</p>
                  </div>
                  <div className="text-center">
                    <p className="text-3xl font-black">
                      {userReviews.filter((r) => r.rating === 5).length}
                    </p>
                    <p className="text-sm text-muted-foreground uppercase font-bold">5 Stelle</p>
                  </div>
                  </div>
                  <div className="mt-8 space-y-2">
                    {[5, 4, 3, 2, 1].map((stars) => {
                      const count = userReviews.filter((r) => r.rating === stars).length;
                      const percentage = userReviews.length > 0 ? (count / userReviews.length) * 100 : 0;
                      return (
                        <div key={stars} className="flex items-center gap-3">
                          <span className="text-sm font-bold w-8">{stars} stelle</span>
                          <div className="flex-1 h-3 bg-muted rounded-full overflow-hidden">
                            <div
                              className="h-full bg-amber-400 rounded-full transition-all"
                              style={{ width: `${percentage}%` }}
                            />
                          </div>
                          <span className="text-sm text-muted-foreground w-8 text-right">{count}</span>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </>
            ) : (
              <div className="text-center py-20">
                <span className="material-symbols-outlined text-6xl text-muted-foreground mb-4">
                  rate_review
                </span>
                <h3 className="text-2xl font-black mb-2">Nessuna recensione</h3>
                <p className="text-muted-foreground">
                  Questo venditore non ha ricevuto feedback ancora.
                </p>
              </div>
            )}
          </>
        )}

        {activeTab === "about" && (
          <div className="max-w-2xl bg-card p-10 rounded-[40px] border border-border shadow-sm space-y-8">
            <h3 className="text-2xl font-black">
              Informazioni sul venditore
            </h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                <div className="size-12 bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    shield_check
                  </span>
                </div>
                <div>
                  <p className="font-black text-sm uppercase text-muted-foreground tracking-wider">
                    Identità verificata
                  </p>
                  <p className="font-bold">Documento caricato e approvato</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-12 bg-primary/10 dark:bg-primary/20 text-primary dark:text-primary/80 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">bolt</span>
                </div>
                <div>
                  <p className="font-black text-sm uppercase text-muted-foreground tracking-wider">
                    Tempi di risposta
                  </p>
                  <p className="font-bold">Risponde solitamente entro 1 ora</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-12 bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    local_shipping
                  </span>
                </div>
                <div>
                  <p className="font-black text-sm uppercase text-muted-foreground tracking-wider">
                    Spedizioni effettuate
                  </p>
                  <p className="font-bold">
                    {user.soldCount || 0} spedizioni completate con successo
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="size-12 bg-amber-100 dark:bg-amber-900/30 text-amber-600 dark:text-amber-400 rounded-xl flex items-center justify-center">
                  <span className="material-symbols-outlined">
                    calendar_today
                  </span>
                </div>
                <div>
                  <p className="font-black text-sm uppercase text-muted-foreground tracking-wider">
                    Membro dal
                  </p>
                  <p className="font-bold">
                    {new Date(user.createdAt).toLocaleDateString("it-IT", {
                      month: "long",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-border">
              <h4 className="font-black mb-4">Categorie preferite</h4>
              <div className="flex flex-wrap gap-2">
                {["Artistico", "Speed", "Freestyle", "Inline"].map((cat) => (
                  <span key={cat} className="px-4 py-2 bg-muted rounded-full text-sm font-bold">
                    {cat}
                  </span>
                ))}
              </div>
            </div>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
