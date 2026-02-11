"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import { MOCK_PRODUCTS, CATEGORIES } from "@/lib/constants";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const RECENT_SEARCHES_KEY = "rotella_recent_searches";
const MAX_RECENT_SEARCHES = 5;

interface SearchBarProps {
  placeholder?: string;
  size?: "default" | "large";
  fullWidth?: boolean;
  className?: string;
}

export default function SearchBar({
  placeholder = "Cerca pattini, ruote, telai...",
  size = "default",
  fullWidth = false,
  className = "",
}: SearchBarProps) {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [recentSearches, setRecentSearches] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const saved = localStorage.getItem(RECENT_SEARCHES_KEY);
    if (saved) {
      try {
        setRecentSearches(JSON.parse(saved));
      } catch {
        setRecentSearches([]);
      }
    }
  }, []);

  const saveRecentSearch = (query: string) => {
    if (!query.trim()) return;
    const updated = [
      query,
      ...recentSearches.filter((s) => s !== query),
    ].slice(0, MAX_RECENT_SEARCHES);
    setRecentSearches(updated);
    localStorage.setItem(RECENT_SEARCHES_KEY, JSON.stringify(updated));
  };

  const handleSearch = (query: string) => {
    if (!query.trim()) return;
    saveRecentSearch(query);
    setIsOpen(false);
    router.push(`/marketplace?q=${encodeURIComponent(query)}`);
  };

  const getSuggestions = (query: string) => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return MOCK_PRODUCTS.filter((p) =>
      p.title.toLowerCase().includes(lowerQuery)
    )
      .slice(0, 5)
      .map((p) => ({ id: p.id, title: p.title }));
  };

  const getCategorySuggestions = (query: string) => {
    if (!query.trim()) return [];
    const lowerQuery = query.toLowerCase();
    return CATEGORIES.filter(
      (c) =>
        c.name.toLowerCase().includes(lowerQuery) ||
        lowerQuery.includes(c.name.toLowerCase())
    ).slice(0, 3);
  };

  const suggestions = getSuggestions(searchQuery);
  const categorySuggestions = getCategorySuggestions(searchQuery);

  const sizeClasses = size === "large" ? "py-4 px-6 text-lg" : "py-2 px-4 text-sm";

  return (
    <div className={fullWidth ? "w-full" : ""}>
      <Popover open={isOpen} onOpenChange={setIsOpen}>
        <PopoverTrigger asChild>
          <div className={`relative w-full ${className}`}>
            <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">
              search
            </span>
            <input
              ref={inputRef}
              type="text"
              placeholder={placeholder}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onFocus={() => setIsOpen(true)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(searchQuery);
                }
              }}
              className={`w-full bg-white border border-border rounded-xl ${sizeClasses} pl-10 pr-4 focus:ring-2 focus:ring-primary/20 outline-none transition-shadow`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
              >
                <span className="material-symbols-outlined text-sm">
                  close
                </span>
              </button>
            )}
          </div>
        </PopoverTrigger>
        <PopoverContent
          className="w-[400px] p-0"
          align="start"
          sideOffset={8}
        >
          <Command>
            <CommandInput
              placeholder="Cerca annunci..."
              value={searchQuery}
              onValueChange={setSearchQuery}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  handleSearch(searchQuery);
                }
              }}
              className="hidden"
            />
            <CommandList>
              {searchQuery.trim() && (
                <>
                  {(suggestions.length > 0 ||
                    categorySuggestions.length > 0) && (
                    <CommandGroup heading="Suggerimenti">
                      {suggestions.map((product) => (
                        <CommandItem
                          key={product.id}
                          onSelect={() => {
                            saveRecentSearch(product.title);
                            router.push(`/product/${product.id}`);
                            setIsOpen(false);
                          }}
                          className="cursor-pointer"
                        >
                          <span className="material-symbols-outlined mr-2 text-muted-foreground">
                            search
                          </span>
                          <span className="line-clamp-1">
                            {product.title}
                          </span>
                        </CommandItem>
                      ))}
                      {categorySuggestions.map((category) => (
                        <CommandItem
                          key={category.id}
                          onSelect={() => {
                            saveRecentSearch(category.name);
                            router.push(
                              `/marketplace?category=${category.id}`
                            );
                            setIsOpen(false);
                          }}
                          className="cursor-pointer"
                        >
                          <span className="material-symbols-outlined mr-2 text-primary">
                            {category.icon}
                          </span>
                          <span>{category.name}</span>
                          <span className="ml-auto text-xs text-muted-foreground">
                            Categoria
                          </span>
                        </CommandItem>
                      ))}
                    </CommandGroup>
                  )}
                  <CommandItem
                    onSelect={() => handleSearch(searchQuery)}
                    className="cursor-pointer font-medium"
                  >
                    <span className="material-symbols-outlined mr-2 text-primary">
                      arrow_forward
                    </span>
                    Cerca &quot;{searchQuery}&quot;
                  </CommandItem>
                  <CommandSeparator />
                </>
              )}

              {recentSearches.length > 0 && (
                <CommandGroup heading="Ricerche recenti">
                  {recentSearches.map((search, index) => (
                    <CommandItem
                      key={index}
                      onSelect={() => handleSearch(search)}
                      className="cursor-pointer"
                    >
                      <span className="material-symbols-outlined mr-2 text-muted-foreground">
                        history
                      </span>
                      <span className="flex-1">{search}</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          const updated = recentSearches.filter(
                            (_, i) => i !== index
                          );
                          setRecentSearches(updated);
                          localStorage.setItem(
                            RECENT_SEARCHES_KEY,
                            JSON.stringify(updated)
                          );
                        }}
                        className="p-1 hover:bg-muted rounded"
                      >
                        <span className="material-symbols-outlined text-sm text-muted-foreground">
                          close
                        </span>
                      </button>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              {!searchQuery.trim() && (
                <CommandGroup heading="Categorie popolari">
                  {CATEGORIES.slice(0, 5).map((category) => (
                    <CommandItem
                      key={category.id}
                      onSelect={() => {
                        router.push(
                          `/marketplace?category=${category.id}`
                        );
                        setIsOpen(false);
                      }}
                      className="cursor-pointer"
                    >
                      <span className="material-symbols-outlined mr-2 text-primary">
                        {category.icon}
                      </span>
                      <span>{category.name}</span>
                      <span className="ml-auto text-xs text-muted-foreground">
                        {category.count} annunci
                      </span>
                    </CommandItem>
                  ))}
                </CommandGroup>
              )}

              <CommandEmpty>
                <div className="py-6 text-center text-muted-foreground">
                  <span className="material-symbols-outlined text-4xl mb-2 block">
                    search_off
                  </span>
                  <p>Nessun risultato trovato</p>
                </div>
              </CommandEmpty>
            </CommandList>
          </Command>
        </PopoverContent>
      </Popover>
    </div>
  );
}
