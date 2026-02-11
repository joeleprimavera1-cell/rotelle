"use client";

import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Product } from "@/lib/types";
import { useAuth } from "@/context/AuthContext";

interface FavoritesContextType {
  favorites: string[];
  addFavorite: (productId: string) => void;
  removeFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  favoriteProducts: Product[];
  loading: boolean;
}

const FavoritesContext = createContext<FavoritesContextType | undefined>(undefined);

const FAVORITES_KEY = "rotella_favorites";

export function FavoritesProvider({ children }: { children: ReactNode }) {
  const [favorites, setFavorites] = useState<string[]>([]);
  const [favoriteProducts, setFavoriteProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const fetchFavorites = async () => {
      setLoading(true);
      try {
        if (isAuthenticated) {
          const response = await fetch("/api/favorites");
          if (response.ok) {
            const data = await response.json();
            // Handle both array and {favorites: []} response formats
            const favoritesArray = Array.isArray(data) ? data : (data.favorites || []);
            const favoriteIds = favoritesArray.map((fav: any) => fav.productId);
            setFavorites(favoriteIds);
            setFavoriteProducts(favoritesArray.map((fav: any) => fav.product));
          }
        } else {
          const saved = localStorage.getItem(FAVORITES_KEY);
          if (saved) {
            try {
              const parsedIds = JSON.parse(saved);
              setFavorites(parsedIds);
            } catch {
              setFavorites([]);
            }
          }
        }
      } catch (error) {
        console.error("Error fetching favorites:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFavorites();
  }, [isAuthenticated]);

  const addFavorite = async (productId: string) => {
    if (favorites.includes(productId)) return;

    try {
      if (isAuthenticated) {
        await fetch("/api/favorites", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ productId }),
        });
      } else {
        const updated = [...favorites, productId];
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      }
      setFavorites((prev) => [...prev, productId]);
    } catch (error) {
      console.error("Error adding favorite:", error);
    }
  };

  const removeFavorite = async (productId: string) => {
    try {
      if (isAuthenticated) {
        await fetch(`/api/favorites/${productId}`, {
          method: "DELETE",
        });
      } else {
        const updated = favorites.filter((id) => id !== productId);
        localStorage.setItem(FAVORITES_KEY, JSON.stringify(updated));
      }
      setFavorites((prev) => prev.filter((id) => id !== productId));
    } catch (error) {
      console.error("Error removing favorite:", error);
    }
  };

  const isFavorite = (productId: string) => favorites.includes(productId);

  return (
    <FavoritesContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        isFavorite,
        favoriteProducts,
        loading,
      }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);
  if (context === undefined) {
    throw new Error("useFavorites must be used within a FavoritesProvider");
  }
  return context;
}
