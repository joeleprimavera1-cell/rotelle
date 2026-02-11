"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import ReportModal from "@/components/ReportModal";
import {
  CATEGORIES,
} from "@/lib/constants";
import { useFavorites } from "@/context/FavoritesContext";
import { useAuth } from "@/context/AuthContext";

function ProductSchema({ product, seller }: { product: any; seller: any }) {
  const images = product.images.length > 0 ? product.images : [product.imageUrl];
  const primaryImage = images[0];

  const schema = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description || "",
    image: images,
    brand: {
      "@type": "Brand",
      name: product.brand,
    },
    category: product.category,
    offers: {
      "@type": "Offer",
      price: product.price,
      priceCurrency: "EUR",
      availability: product.status === "attivo"
        ? "https://schema.org/InStock"
        : "https://schema.org/OutOfStock",
      url: `https://rotella.com/product/${product.id}`,
      seller: {
        "@type": "Person",
        name: seller.name,
        identifier: seller.id,
      },
      itemCondition: product.condition === "Nuovo"
        ? "https://schema.org/NewCondition"
        : "https://schema.org/UsedCondition",
    },
    additionalProperty: [
      { "@type": "PropertyValue", name: "Condizione", value: product.condition },
      { "@type": "PropertyValue", name: "Taglia", value: product.size || "N/A" },
      { "@type": "PropertyValue", name: "Livello", value: product.level || "N/A" },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

function BreadcrumbSchema({ product, category }: { product: any; category: any }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      {
        "@type": "ListItem",
        position: 1,
        name: "Home",
        item: "https://rotella.com",
      },
      {
        "@type": "ListItem",
        position: 2,
        name: "Marketplace",
        item: "https://rotella.com/marketplace",
      },
      {
        "@type": "ListItem",
        position: 3,
        name: category?.name || product.category,
        item: `https://rotella.com/marketplace?category=${product.category}`,
      },
      {
        "@type": "ListItem",
        position: 4,
        name: product.brand,
        item: `https://rotella.com/product/${product.id}`,
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
    />
  );
}

export default function ProductDetail() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { user } = useAuth();
  const { isFavorite: checkFavorite, addFavorite, removeFavorite } = useFavorites();

  const [product, setProduct] = useState<any>(null);
  const [seller, setSeller] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [similarProducts, setSimilarProducts] = useState<any[]>([]);

  const isFavorite = product ? checkFavorite(product.id) : false;

  const [activeImg, setActiveImg] = useState(0);
  const [showReportModal, setShowReportModal] = useState(false);
  const [showShareToast, setShowShareToast] = useState(false);

  useEffect(() => {
    const fetchProduct = async () => {
      if (!params?.id) return;

      try {
        const response = await fetch(`/api/products/${params.id}`);
        if (!response.ok) {
          router.push("/marketplace");
          return;
        }
        const data = await response.json();
        setProduct(data);

        if (data.user) {
          setSeller(data.user);
        }

        const categoryParam = `category=${data.category}`;
        const similarResponse = await fetch(`/api/products?${categoryParam}&limit=4`);
        const similarData = await similarResponse.json();
        const filtered = (similarData.products || []).filter((p: any) => p.id !== params.id);
        setSimilarProducts(filtered.slice(0, 4));
      } catch (error) {
        console.error("Error fetching product:", error);
        router.push("/marketplace");
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [params?.id, router]);

  const images = product?.images?.length > 0
    ? product.images.map((img: any) => img.url)
    : product?.imageUrl
    ? [product.imageUrl]
    : [];

  const category = CATEGORIES.find((c) => c.id === product?.category);

  useEffect(() => {
    if (!product) return;
    document.title = `${product.title} - Rotella.com`;
    const metaDescription = document.querySelector('meta[name="description"]');
    if (metaDescription) {
      metaDescription.setAttribute("content", `${product.title} - €${product.price}. ${product.description?.slice(0, 150)}...`);
    }
  }, [product]);

  const getConditionColor = (condition: string) => {
    switch (condition) {
      case "Nuovo":
        return "bg-green-100 text-green-700";
      case "Come nuovo":
        return "bg-primary/10 text-primary";
      case "Ottimo stato":
        return "bg-yellow-100 text-yellow-700";
      case "Usato":
        return "bg-gray-100 text-gray-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  const handleFavorite = () => {
    if (isFavorite) {
      removeFavorite(product.id);
    } else {
      addFavorite(product.id);
    }
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2000);
  };

  const handleContactSeller = async () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (user.id === seller?.id) {
      alert("Non puoi contattare te stesso!");
      return;
    }

    try {
      const response = await fetch("/api/conversations", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          productId: product.id,
          text: "Salve! Sono interessato a questo articolo. È ancora disponibile?",
        }),
      });

      if (response.ok) {
        const data = await response.json();
        router.push(`/dashboard/messaggi?conversationId=${data.id}`);
      } else {
        const error = await response.json();
        alert(error.message || "Errore nella creazione della conversazione");
      }
    } catch (error) {
      console.error("Error creating conversation:", error);
      alert("Si è verificato un errore");
    }
  };

  const handleReport = async (reason: string, notes: string) => {
    if (!user) {
      alert("Devi essere autenticato per segnalare un annuncio");
      return;
    }

    try {
      const response = await fetch("/api/reports", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          reason,
          notes,
          productId: product?.id,
        }),
      });

      if (response.ok) {
        alert("Segnalazione inviata con successo!");
      } else {
        const error = await response.json();
        alert(error.message || "Errore nell'invio della segnalazione");
      }
    } catch (error) {
      console.error("Error submitting report:", error);
      alert("Si è verificato un errore");
    }
  };

  const prevImage = () => {
    setActiveImg((prev) => (prev === 0 ? images.length - 1 : prev - 1));
  };

  const nextImage = () => {
    setActiveImg((prev) => (prev === images.length - 1 ? 0 : prev + 1));
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
          <p className="text-gray-500">Caricamento prodotto...</p>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Prodotto non trovato</h1>
          <Link href="/marketplace" className="text-primary">
            Torna al marketplace
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <ProductSchema product={product} seller={seller} />
      <BreadcrumbSchema product={product} category={category} />
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        
        <button 
          onClick={() => router.push("/marketplace")}
          className="flex items-center text-sm font-medium text-gray-500 hover:text-primary mb-6"
        >
          <span className="material-symbols-outlined text-base mr-1">arrow_back</span> Torna al marketplace
        </button>

        <div className="grid lg:grid-cols-3 gap-8">
          
          <div className="lg:col-span-2 space-y-6">
            
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className="aspect-[4/3] w-full bg-gray-100 relative">
                <img src={images[activeImg]} alt={product.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 right-4 flex space-x-2">
                  <button 
                    onClick={handleShare}
                    className="p-2 bg-white/90 backdrop-blur rounded-full text-gray-500 hover:text-primary transition-colors shadow-sm"
                  >
                    <span className="material-symbols-outlined">share</span>
                  </button>
                  <button 
                    onClick={handleFavorite}
                    className={`p-2 bg-white/90 backdrop-blur rounded-full transition-colors shadow-sm ${
                      isFavorite ? "text-red-500" : "text-gray-500 hover:text-red-500"
                    }`}
                  >
                    <span className="material-symbols-outlined">{isFavorite ? "favorite" : "favorite_border"}</span>
                  </button>
                </div>

                {images.length > 1 && (
                  <>
                    <button
                      onClick={prevImage}
                      className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <span className="material-symbols-outlined">arrow_back_ios</span>
                    </button>
                    <button
                      onClick={nextImage}
                      className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white text-gray-700 p-2 rounded-full shadow-lg opacity-0 hover:opacity-100 transition-opacity"
                    >
                      <span className="material-symbols-outlined">arrow_forward_ios</span>
                    </button>
                  </>
                )}

                {images.length > 1 && (
                  <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
                    {images.map((_: any, i: number) => (
                      <button
                        key={i}
                        onClick={() => setActiveImg(i)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          activeImg === i ? "bg-white w-6" : "bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                )}

                {images.length > 1 && (
                  <div className="absolute top-4 left-4 bg-black/60 text-white text-xs font-bold px-3 py-1.5 rounded-full">
                    {activeImg + 1} / {images.length}
                  </div>
                )}
              </div>
              <div className="p-4 flex gap-4 overflow-x-auto">
                {images.map((img: any, idx: number) => (
                  <button key={idx} className="w-20 h-20 rounded-lg overflow-hidden flex-shrink-0 border-2 border-transparent hover:border-primary focus:border-primary transition-all">
                    <img src={img} alt="" className="w-full h-full object-cover" />
                  </button>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-sm font-semibold">{category?.name || product.category}</span>
                <span className={`px-3 py-1 rounded-full text-sm font-medium ${getConditionColor(product.condition)}`}>{product.condition}</span>
                {product.size && <span className="bg-gray-100 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">Taglia: {product.size}</span>}
              </div>
              
              <h1 className="text-3xl font-bold text-slate-900 mb-4">{product.title}</h1>
              
              <div className="prose prose-slate max-w-none text-gray-600">
                <h3 className="text-lg font-semibold text-slate-900 mb-2">Descrizione</h3>
                <p>{product.description || "Nessuna descrizione disponibile."}</p>
              </div>

              {product.brand && product.brand !== "Altro" && (
                <div className="mt-6 pt-6 border-t border-gray-100 grid grid-cols-2 gap-4">
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Marca</span>
                    <p className="font-medium text-slate-900">{product.brand}</p>
                  </div>
                  <div>
                    <span className="text-xs text-gray-400 uppercase tracking-wide">Pubblicato</span>
                    <p className="font-medium text-slate-900">
                      {new Date(product.createdAt).toLocaleDateString("it-IT", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              )}
            </div>

            {similarProducts.length > 0 && (
              <div className="pt-8 border-t border-gray-100">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-2xl font-bold text-slate-900">Annunci simili</h3>
                  <Link
                    href={`/marketplace?category=${product.category}`}
                    className="text-primary font-semibold text-sm flex items-center gap-1"
                  >
                    Vedi tutti{" "}
                    <span className="material-symbols-outlined text-sm">arrow_forward</span>
                  </Link>
                </div>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                  {similarProducts.map((p: any) => {
                    const simImages = p.images?.map((img: any) => img.url) || [];
                    return (
                      <ProductCard
                        key={p.id}
                        product={{
                          ...p,
                          imageUrl: simImages[0] || p.imageUrl,
                          images: simImages,
                          seller: p.user,
                        }}
                      />
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          <div className="space-y-6">
            
            <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm sticky top-24">
               <div className="mb-6">
                  <p className="text-4xl font-bold text-slate-900">€{product.price}</p>
                  <p className="text-sm text-gray-500 mt-1">Prezzo trattabile</p>
               </div>
               
               <div className="space-y-3">
                  <button
                    onClick={handleContactSeller}
                    className="w-full bg-primary hover:bg-primary/90 text-white py-4 rounded-xl font-semibold text-lg shadow-lg shadow-primary/20 transition-all"
                  >
                    Contatta Venditore
                  </button>
                  <button className="w-full border-2 border-gray-200 hover:border-primary/30 text-gray-700 hover:text-primary py-4 rounded-xl font-semibold text-lg transition-all">
                    Fai un'offerta
                  </button>
               </div>

               <div className="mt-6 pt-6 border-t border-gray-100">
                  <div className="flex items-center text-sm text-gray-500 mb-2">
                     <span className="material-symbols-outlined h-4 w-4 text-primary mr-2">verified_user</span>
                     <span>Protezione acquisti attiva</span>
                  </div>
                  <div className="flex items-center text-sm text-gray-500">
                     <span className="material-symbols-outlined h-4 w-4 text-gray-400 mr-2">location_on</span>
                     <span>Spedizione da {product.location}</span>
                  </div>
               </div>
            </div>

            {seller && (
              <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm">
                <h3 className="font-semibold text-slate-900 mb-4">Venditore</h3>
                <Link
                  href={`/profile/${seller.id}`}
                  className="flex items-center space-x-4 mb-4 group"
                >
                  <img src={seller.avatar || "https://via.placeholder.com/56"} alt={seller.name} className="w-12 h-12 rounded-full object-cover" />
                  <div>
                    <div className="flex items-center">
                      <p className="font-bold text-slate-900">{seller.name}</p>
                      {seller.isVerified && <span className="material-symbols-outlined h-4 w-4 text-primary ml-1">verified</span>}
                    </div>
                    <p className="text-sm text-gray-500 flex items-center">
                      <span className="text-yellow-400 mr-1">★</span> {seller.rating || seller.ratingAvg || "N/A"} ({seller.reviewCount || 42} recensioni)
                    </p>
                  </div>
                </Link>
                
                <div className="flex gap-2">
                  <button
                    onClick={handleContactSeller}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-xl font-semibold text-sm transition-colors flex items-center justify-center"
                  >
                    <span className="material-symbols-outlined text-base mr-1">chat</span> Chat
                  </button>
                  <Link
                    href={`/profile/${seller.id}`}
                    className="flex-1 border-2 border-gray-200 hover:border-primary/30 text-gray-700 hover:text-primary py-3 rounded-xl font-semibold text-sm transition-all text-center"
                  >
                    Profilo
                  </Link>
                </div>
              </div>
            )}

          </div>

        </div>
      </main>
      <Footer />

      <ReportModal
        isOpen={showReportModal}
        onClose={() => setShowReportModal(false)}
        onSubmit={handleReport}
      />

      {showShareToast && (
        <div className="fixed bottom-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white px-6 py-3 rounded-full shadow-lg z-50 flex items-center gap-2 animate-in slide-in-from-bottom-4">
          <span className="material-symbols-outlined text-sm">check_circle</span>
          <span className="text-sm font-medium">Link copiato negli appunti!</span>
        </div>
      )}
    </div>
  );
}
