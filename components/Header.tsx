"use client";

import { useState, useRef, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { signOut } from "next-auth/react";
import { useFavorites } from "@/context/FavoritesContext";
import { useAuth } from "@/context/AuthContext";

export default function Header() {
  const { favorites } = useFavorites();
  const { user, isAuthenticated, loading } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);
  const userMenuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (userMenuRef.current && !userMenuRef.current.contains(e.target as Node)) {
        setUserMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="sticky top-0 z-50 glass-header">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 sm:h-20">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="bg-gradient-to-br from-primary to-primary/80 p-2 rounded-xl shadow-sm group-hover:shadow-md transition-all">
              <span className="material-symbols-outlined text-2xl text-white">
                roller_skating
              </span>
            </div>
            <div className="hidden sm:block">
              <span className="font-bold text-xl tracking-tight bg-gradient-to-r from-primary to-primary/70 bg-clip-text text-transparent">
                Rotella
              </span>
              <span className="font-bold text-xl tracking-tight text-foreground">.com</span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-1 mx-8">
            <Link
              href="/marketplace"
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-accent rounded-lg transition-all"
            >
              Marketplace
            </Link>
            <Link
              href="/community"
              className="px-4 py-2 text-sm font-medium text-foreground/70 hover:text-primary hover:bg-accent rounded-lg transition-all"
            >
              Community
            </Link>
          </div>

          {/* Actions - Right Side */}
          <div className="flex items-center gap-3 ml-auto">
            {/* Sell Button - More Prominent */}
            <Link
              href="/post"
              className="hidden sm:flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-lg transition-all active:scale-95"
            >
              <span className="material-symbols-outlined text-lg">add_circle</span>
              <span>Vendi</span>
            </Link>

            {/* Favorites - Only when authenticated */}
            {isAuthenticated && (
              <Link
                href="/dashboard/preferiti"
                className="relative p-2.5 hover:bg-accent rounded-xl transition-all"
                aria-label="Preferiti"
              >
                <span className="material-symbols-outlined text-xl text-foreground/70 hover:text-primary transition-colors">
                  favorite
                </span>
                {favorites.length > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary text-white text-[10px] font-bold min-w-[18px] h-[18px] rounded-full flex items-center justify-center px-1 ring-2 ring-background">
                    {favorites.length > 99 ? '99+' : favorites.length}
                  </span>
                )}
              </Link>
            )}

            {/* User Menu / Auth Buttons */}
            {loading ? (
              <div className="w-10 h-10 rounded-full bg-muted animate-pulse" />
            ) : isAuthenticated && user ? (
              <div className="relative" ref={userMenuRef}>
                <button
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2.5 p-1.5 pr-3 hover:bg-accent/70 rounded-xl transition-all group"
                  aria-label="Menu utente"
                >
                  {user.image ? (
                    <Image
                      src={user.image}
                      alt={user.name || 'User'}
                      width={40}
                      height={40}
                      className="rounded-full ring-2 ring-primary/30 group-hover:ring-primary/50 transition-all"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary to-primary/70 text-white flex items-center justify-center text-base font-bold ring-2 ring-primary/30 group-hover:ring-primary/50 transition-all shadow-sm">
                      {user.name?.charAt(0).toUpperCase() || 'U'}
                    </div>
                  )}
                  <span className="hidden lg:block text-sm font-semibold text-foreground max-w-[120px] truncate">
                    {user.name}
                  </span>
                  <span className="material-symbols-outlined text-lg text-muted-foreground hidden lg:block group-hover:text-foreground transition-colors">
                    {userMenuOpen ? 'expand_less' : 'expand_more'}
                  </span>
                </button>

                {/* Dropdown Menu */}
                {userMenuOpen && (
                  <div className="absolute right-0 top-full mt-3 w-64 bg-card/95 backdrop-blur-lg border border-border/50 rounded-2xl shadow-xl overflow-hidden animate-fade-in">
                    <div className="p-5 border-b border-border bg-gradient-to-br from-primary/10 to-transparent">
                      <p className="text-sm font-bold text-foreground truncate mb-0.5">{user.name}</p>
                      <p className="text-xs text-muted-foreground truncate">{user.email}</p>
                    </div>
                    <div className="py-2 px-2">
                      <Link
                        href="/dashboard"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                      >
                        <span className="material-symbols-outlined text-xl text-primary">dashboard</span>
                        Dashboard
                      </Link>
                      <Link
                        href="/dashboard/annunci"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                      >
                        <span className="material-symbols-outlined text-xl text-primary">inventory_2</span>
                        I miei annunci
                      </Link>
                      <Link
                        href="/dashboard/messaggi"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                      >
                        <span className="material-symbols-outlined text-xl text-primary">chat</span>
                        Messaggi
                      </Link>
                      <Link
                        href="/dashboard/preferiti"
                        onClick={() => setUserMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-foreground hover:bg-primary/10 hover:text-primary rounded-xl transition-all"
                      >
                        <span className="material-symbols-outlined text-xl text-primary">favorite</span>
                        Preferiti
                      </Link>
                    </div>
                    <div className="border-t border-border py-2 px-2">
                      <button
                        onClick={() => {
                          setUserMenuOpen(false);
                          signOut({ callbackUrl: "/" });
                        }}
                        className="flex items-center gap-3 px-4 py-3 text-sm font-medium text-destructive hover:bg-destructive/10 rounded-xl transition-all w-full text-left"
                      >
                        <span className="material-symbols-outlined text-xl">logout</span>
                        Esci
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="flex items-center gap-3">
                <Link
                  href="/login"
                  className="hidden sm:flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-foreground/70 hover:text-primary hover:bg-accent rounded-xl transition-all"
                >
                  <span className="material-symbols-outlined text-lg">login</span>
                  Accedi
                </Link>
                <Link
                  href="/registrati"
                  className="flex items-center gap-2 bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:shadow-lg transition-all active:scale-95"
                >
                  <span className="material-symbols-outlined text-lg">person_add</span>
                  <span className="hidden sm:inline">Registrati</span>
                  <span className="sm:hidden">Registrati</span>
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 hover:bg-accent rounded-lg transition-all"
              aria-label="Menu"
            >
              <span className="material-symbols-outlined text-foreground">
                {mobileMenuOpen ? "close" : "menu"}
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-border bg-card/95 backdrop-blur-lg animate-fade-in">
          <div className="px-4 py-4 space-y-1 max-h-[calc(100vh-5rem)] overflow-y-auto">
            <Link
              href="/marketplace"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
            >
              <span className="material-symbols-outlined text-primary">store</span>
              Marketplace
            </Link>
            <Link
              href="/community"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
            >
              <span className="material-symbols-outlined text-primary">groups</span>
              Community
            </Link>
            <Link
              href="/post"
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
            >
              <span className="material-symbols-outlined text-primary">add_circle</span>
              Vendi
            </Link>

            {isAuthenticated && user ? (
              <>
                <div className="border-t border-border my-2"></div>
                <Link
                  href="/dashboard"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
                >
                  <span className="material-symbols-outlined text-primary">dashboard</span>
                  Dashboard
                </Link>
                <Link
                  href="/dashboard/preferiti"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
                >
                  <span className="material-symbols-outlined text-primary">favorite</span>
                  Preferiti
                  {favorites.length > 0 && (
                    <span className="ml-auto bg-primary text-white text-xs font-bold px-2 py-0.5 rounded-full">
                      {favorites.length}
                    </span>
                  )}
                </Link>
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    signOut({ callbackUrl: "/" });
                  }}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-destructive hover:bg-destructive/10 transition-colors w-full text-left"
                >
                  <span className="material-symbols-outlined">logout</span>
                  Esci
                </button>
              </>
            ) : (
              <>
                <div className="border-t border-border my-2"></div>
                <Link
                  href="/login"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium text-foreground hover:bg-accent transition-colors"
                >
                  <span className="material-symbols-outlined text-primary">login</span>
                  Accedi
                </Link>
                <Link
                  href="/registrati"
                  onClick={() => setMobileMenuOpen(false)}
                  className="flex items-center gap-3 px-4 py-3 rounded-xl text-base font-medium bg-primary text-white hover:bg-primary/90 transition-colors"
                >
                  <span className="material-symbols-outlined">person_add</span>
                  Registrati
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
