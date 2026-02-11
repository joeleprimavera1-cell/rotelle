"use client";

import Link from "next/link";
import { Product } from "@/lib/types";
import { useFavorites } from "@/context/FavoritesContext";
import { useAuth } from "@/context/AuthContext";

interface ProductCardProps {
  product: Product;
  viewMode?: "grid" | "list";
}

export default function ProductCard({ product, viewMode = "grid" }: ProductCardProps) {
  const { isFavorite, addFavorite, removeFavorite } = useFavorites();
  const { isAuthenticated } = useAuth();

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (isFavorite(product.id)) {
      removeFavorite(product.id);
    } else {
      addFavorite(product.id);
    }
  };

  if (viewMode === "list") {
    return (
      <Link
        href={`/product/${product.id}`}
        className="group bg-card border border-border hover:border-primary/30 rounded-2xl p-4 hover:shadow-lg transition-all duration-300 flex gap-4"
      >
        <div className="relative w-32 h-32 shrink-0 overflow-hidden rounded-xl bg-gradient-to-br from-muted to-muted/50">
          <img
            src={product.imageUrl}
            alt={product.title}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
          />
          {product.isPromoted && (
            <span className="absolute top-2 left-2 px-2.5 py-1 bg-gradient-to-r from-primary to-primary/80 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm">
              In Evidenza
            </span>
          )}
        </div>
        <div className="flex-1 flex flex-col min-w-0">
          <div className="flex justify-between items-start mb-2">
            <span className="inline-flex items-center text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
              {product.category}
            </span>
            <span className="text-xs text-muted-foreground font-medium">{product.postedAt}</span>
          </div>
          <h3 className="font-bold text-foreground mb-1.5 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
            {product.title}
          </h3>
          <div className="flex items-center gap-2 mb-3 flex-wrap">
            <span className="text-xs text-muted-foreground bg-muted px-2.5 py-1 rounded-md">
              {product.condition}
            </span>
            {product.size && (
              <span className="text-xs text-foreground/70 border border-border px-2 py-1 rounded-md">
                Tg. {product.size}
              </span>
            )}
            {product.brand && product.brand !== "Altro" && (
              <span className="text-xs text-muted-foreground">{product.brand}</span>
            )}
          </div>
          <div className="mt-auto flex items-center justify-between">
            <span className="text-xl font-bold text-foreground">
              {product.price === 0 ? (
                <span className="text-primary">Regalo</span>
              ) : (
                `€${product.price.toFixed(2)}`
              )}
            </span>
            <div className="flex items-center text-xs text-muted-foreground gap-1">
              <span className="material-symbols-outlined text-base">location_on</span>
              <span className="truncate max-w-[120px]">{product.location}</span>
            </div>
          </div>
        </div>
      </Link>
    );
  }

  return (
    <Link
      href={`/product/${product.id}`}
      className="group bg-card border border-border hover:border-primary/30 rounded-2xl p-3 hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col h-full"
    >
      <div className="relative aspect-square overflow-hidden rounded-xl mb-3 bg-gradient-to-br from-muted to-muted/50">
        <img
          src={product.imageUrl}
          alt={product.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />

        {/* Favorite Button */}
        {isAuthenticated && (
          <button
            className="absolute top-2 right-2 p-2.5 bg-white/95 hover:bg-white backdrop-blur-sm rounded-full shadow-md hover:shadow-lg transition-all active:scale-90 z-10"
            onClick={handleFavoriteClick}
            aria-label={isFavorite(product.id) ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
          >
            <span className={`material-symbols-outlined text-lg transition-all ${
              isFavorite(product.id)
                ? "text-red-500 filled-icon"
                : "text-muted-foreground hover:text-red-500"
            }`}>
              favorite
            </span>
          </button>
        )}

        {/* Promoted Badge */}
        {product.isPromoted && (
          <span className="absolute top-2 left-2 px-2.5 py-1 bg-gradient-to-r from-primary to-primary/80 text-white text-[10px] font-bold uppercase tracking-wider rounded-lg shadow-sm">
            In Evidenza
          </span>
        )}

        {/* Shipping Badge */}
        {product.shippingAvailable && (
          <span className="absolute bottom-2 left-2 bg-white/95 backdrop-blur-sm text-primary border border-primary/20 text-[10px] font-bold px-2.5 py-1 rounded-lg shadow-sm">
            <span className="material-symbols-outlined text-xs mr-0.5 align-middle">local_shipping</span>
            Spedizione
          </span>
        )}
      </div>

      <div className="flex-1 flex flex-col">
        <div className="flex justify-between items-start mb-1.5">
          <span className="inline-flex items-center text-xs font-semibold text-primary bg-primary/10 px-2.5 py-1 rounded-full">
            {product.category}
          </span>
          <span className="text-xs text-muted-foreground font-medium">{product.postedAt}</span>
        </div>

        <h3 className="font-bold text-foreground mb-1 leading-snug line-clamp-2 group-hover:text-primary transition-colors">
          {product.title}
        </h3>

        <div className="mt-auto pt-3">
          <div className="flex justify-between items-end mb-2">
            <span className="text-xl font-bold text-foreground">
              {product.price === 0 ? (
                <span className="text-primary">Regalo</span>
              ) : (
                `€${product.price.toFixed(2)}`
              )}
            </span>
            {product.size && (
              <span className="text-xs text-foreground/70 border border-border px-2 py-0.5 rounded-md">
                Tg. {product.size}
              </span>
            )}
          </div>

          <div className="flex items-center justify-between border-t border-border pt-2.5">
            <div className="flex items-center text-xs text-muted-foreground gap-1">
              <span className="material-symbols-outlined text-sm">location_on</span>
              <span className="truncate max-w-[120px]">{product.location}</span>
            </div>
            {product.condition && (
              <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-md">
                {product.condition}
              </span>
            )}
          </div>
        </div>
      </div>
    </Link>
  );
}
