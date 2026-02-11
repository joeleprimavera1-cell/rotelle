"use client";

import { useState, useEffect, useMemo, Suspense } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import ProductCard from "@/components/ProductCard";
import {
  CATEGORIES,
  SUBCATEGORIES,
  BRANDS,
  ITALIAN_REGIONS,
} from "@/lib/constants";
import { cn } from "@/lib/utils";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";

const CONDITIONS = ["Nuovo", "Come nuovo", "Ottimo stato", "Usato"];
const ITEMS_PER_PAGE = 12;
const SORT_OPTIONS = [
  { value: "newest", label: "Più recenti" },
  { value: "price_asc", label: "Prezzo: basso a alto" },
  { value: "price_desc", label: "Prezzo: alto a basso" },
  { value: "oldest", label: "Meno recenti" },
  { value: "views", label: "Più visti" },
];

function MarketplaceContent() {
  const router = useRouter();
  const searchParams = useSearchParams();

  const [selectedCategory, setSelectedCategory] = useState<string | null>(
    searchParams.get("category") || null
  );
  const [selectedSubcategory, setSelectedSubcategory] = useState<string | null>(
    searchParams.get("subcategory") || null
  );
  const [searchQuery, setSearchQuery] = useState(
    searchParams.get("q") || ""
  );
  const [minPrice, setMinPrice] = useState<number | null>(
    searchParams.get("minPrice")
      ? parseInt(searchParams.get("minPrice")!)
      : null
  );
  const [maxPrice, setMaxPrice] = useState<number | null>(
    searchParams.get("maxPrice")
      ? parseInt(searchParams.get("maxPrice")!)
      : null
  );
  const [priceRange, setPriceRange] = useState<[number, number]>([0, 1000]);
  const [selectedConditions, setSelectedConditions] = useState<string[]>([]);
  const [selectedBrands, setSelectedBrands] = useState<string[]>([]);
  const [selectedRegion, setSelectedRegion] = useState<string | null>(null);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [onlyWithShipping, setOnlyWithShipping] = useState(false);
  const [sortBy, setSortBy] = useState(
    searchParams.get("sort") || "newest"
  );
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [currentPage, setCurrentPage] = useState(
    parseInt(searchParams.get("page") || "1")
  );
  const [isMobileFiltersOpen, setIsMobileFiltersOpen] = useState(false);

  const [products, setProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [totalProducts, setTotalProducts] = useState(0);
  const [totalPages, setTotalPages] = useState(1);

  useEffect(() => {
    const params = new URLSearchParams();
    if (selectedCategory) params.set("category", selectedCategory);
    if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
    if (searchQuery) params.set("q", searchQuery);
    if (minPrice !== null) params.set("minPrice", minPrice.toString());
    if (maxPrice !== null) params.set("maxPrice", maxPrice.toString());
    if (selectedConditions.length > 0)
      params.set("condition", selectedConditions.join(","));
    if (selectedBrands.length > 0) params.set("brand", selectedBrands.join(","));
    if (selectedRegion) params.set("region", selectedRegion);
    if (selectedSize) params.set("size", selectedSize);
    if (onlyWithShipping) params.set("shipping", "true");
    if (sortBy !== "recent") params.set("sort", sortBy);
    if (currentPage > 1) params.set("page", currentPage.toString());

    const newUrl = params.toString()
      ? `/marketplace?${params.toString()}`
      : "/marketplace";
    router.push(newUrl, { scroll: false });
  }, [
    selectedCategory,
    selectedSubcategory,
    searchQuery,
    minPrice,
    maxPrice,
    selectedConditions,
    selectedBrands,
    selectedRegion,
    selectedSize,
    onlyWithShipping,
    sortBy,
    currentPage,
    router,
  ]);

  useEffect(() => {
    setSelectedSubcategory(null);
    setCurrentPage(1);
  }, [selectedCategory]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (selectedCategory) params.set("category", selectedCategory);
        if (selectedSubcategory) params.set("subcategory", selectedSubcategory);
        if (searchQuery) params.set("q", searchQuery);
        if (minPrice !== null) params.set("minPrice", minPrice.toString());
        if (maxPrice !== null) params.set("maxPrice", maxPrice.toString());
        if (selectedConditions.length > 0) {
          selectedConditions.forEach((c) => params.append("condition", c));
        }
        if (selectedBrands.length > 0) {
          selectedBrands.forEach((b) => params.append("brand", b));
        }
        if (selectedRegion) params.set("location", selectedRegion);
        if (selectedSize) params.set("size", selectedSize);
        if (onlyWithShipping) params.set("shipping", "true");
        if (sortBy && sortBy !== "newest") params.set("sort", sortBy);
        params.set("page", currentPage.toString());
        params.set("limit", ITEMS_PER_PAGE.toString());

        const response = await fetch(`/api/products?${params.toString()}`);
        const data = await response.json();

        setProducts(data.products || []);
        setTotalProducts(data.pagination?.total || 0);
        setTotalPages(data.pagination?.totalPages || 1);
      } catch (error) {
        console.error("Error fetching products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [
    selectedCategory,
    selectedSubcategory,
    searchQuery,
    minPrice,
    maxPrice,
    selectedConditions,
    selectedBrands,
    selectedRegion,
    selectedSize,
    onlyWithShipping,
    sortBy,
    currentPage,
  ]);

  const getCategoryCount = (categoryId: string) => {
    return products.filter((p) => p.category === categoryId).length;
  };

  const availableSizes = useMemo(() => {
    const sizes = new Set<string>();
    products.forEach((p) => {
      if (p.size) sizes.add(p.size);
    });
    return Array.from(sizes).sort();
  }, [products]);

  const resetFilters = () => {
    setSelectedCategory(null);
    setSelectedSubcategory(null);
    setSearchQuery("");
    setMinPrice(null);
    setMaxPrice(null);
    setPriceRange([0, 1000]);
    setSelectedConditions([]);
    setSelectedBrands([]);
    setSelectedRegion(null);
    setSelectedSize(null);
    setOnlyWithShipping(false);
    setSortBy("recent");
    setCurrentPage(1);
  };

  const activeFiltersCount = [
    selectedCategory,
    selectedSubcategory,
    minPrice !== null,
    maxPrice !== null,
    selectedConditions.length > 0,
    selectedBrands.length > 0,
    selectedRegion,
    selectedSize,
    onlyWithShipping,
  ].filter(Boolean).length;

  const FilterSidebar = () => (
    <div className="space-y-6">
      <section>
        <h3 className="text-lg font-semibold mb-4">Categorie</h3>
        <div className="flex flex-col gap-1">
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              onClick={() =>
                setSelectedCategory(
                  selectedCategory === cat.id ? null : cat.id
                )
              }
              className={cn(
                "flex items-center gap-3 px-3 py-2.5 rounded-xl transition-colors group text-left",
                selectedCategory === cat.id
                  ? "bg-primary/10 text-primary"
                  : "hover:bg-gray-50"
              )}
            >
              <span
                className={cn(
                  "material-symbols-outlined",
                  selectedCategory === cat.id
                    ? "text-primary"
                    : "text-gray-500 group-hover:text-primary"
                )}
              >
                {cat.icon}
              </span>
              <span
                className={cn(
                  "text-sm font-semibold flex-1",
                  selectedCategory === cat.id
                    ? "text-primary"
                    : "text-gray-700 group-hover:text-slate-900"
                )}
              >
                {cat.name}
              </span>
              <Badge variant="secondary" className="text-xs bg-gray-100 text-gray-600">
                {getCategoryCount(cat.id)}
              </Badge>
            </button>
          ))}
        </div>
      </section>

      {selectedCategory && SUBCATEGORIES[selectedCategory] && (
        <section>
          <h3 className="text-base font-semibold mb-3 text-gray-600">
            Sottocategorie
          </h3>
          <div className="flex flex-col gap-1">
            {SUBCATEGORIES[selectedCategory].map((sub) => (
              <button
                key={sub.id}
                onClick={() =>
                  setSelectedSubcategory(
                    selectedSubcategory === sub.id ? null : sub.id
                  )
                }
                className={cn(
                  "flex items-center gap-2 px-3 py-2 rounded-lg transition-colors text-left text-sm",
                  selectedSubcategory === sub.id
                    ? "bg-primary/10 text-primary font-semibold"
                    : "hover:bg-gray-50 text-gray-700"
                )}
              >
                <span
                  className={cn(
                    "material-symbols-outlined text-sm",
                    selectedSubcategory === sub.id
                      ? "text-primary"
                      : "text-gray-400"
                  )}
                >
                  {selectedSubcategory === sub.id
                    ? "check_box"
                    : "check_box_outline_blank"}
                </span>
                {sub.name}
              </button>
            ))}
          </div>
        </section>
      )}

      <hr className="border-gray-200" />

      <section>
        <h3 className="text-lg font-semibold mb-4">Prezzo (&euro;)</h3>
        <div className="space-y-4">
          <div className="flex gap-3">
            <input
              type="number"
              placeholder="Min"
              value={minPrice ?? ""}
              onChange={(e) =>
                setMinPrice(e.target.value ? parseInt(e.target.value) : null)
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-sm"
            />
            <input
              type="number"
              placeholder="Max"
              value={maxPrice ?? ""}
              onChange={(e) =>
                setMaxPrice(e.target.value ? parseInt(e.target.value) : null)
              }
              className="w-full px-4 py-3 border border-gray-200 rounded-xl focus:ring-2 focus:ring-primary focus:border-transparent outline-none text-sm"
            />
          </div>
          <Slider
            value={[
              minPrice ?? 0,
              maxPrice ?? Math.max(...products.map((p) => p.price), 1000),
            ]}
            onValueChange={([min, max]) => {
              setMinPrice(min);
              setMaxPrice(max);
            }}
            max={Math.max(...products.map((p) => p.price), 1000)}
            step={10}
            className="w-full"
          />
          <div className="flex justify-between text-xs text-gray-500">
            <span>{minPrice ?? 0}€</span>
            <span>
              {maxPrice ?? Math.max(...products.map((p) => p.price), 1000)}€
            </span>
          </div>
        </div>
      </section>

      <hr className="border-gray-200" />

      <section>
        <h3 className="text-lg font-semibold mb-4">Condizione</h3>
        <div className="space-y-2">
          {CONDITIONS.map((condition) => (
            <label
              key={condition}
              className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors"
            >
              <Checkbox
                checked={selectedConditions.includes(condition)}
                onCheckedChange={(checked) => {
                  if (checked) {
                    setSelectedConditions([...selectedConditions, condition]);
                  } else {
                    setSelectedConditions(
                      selectedConditions.filter((c) => c !== condition)
                    );
                  }
                }}
              />
              <span className="text-sm text-gray-700">{condition}</span>
            </label>
          ))}
        </div>
      </section>

      <hr className="border-gray-200" />

      <section>
        <h3 className="text-lg font-semibold mb-4">Marca</h3>
        <Popover>
          <PopoverTrigger asChild>
            <button className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 flex items-center justify-between hover:bg-gray-50 transition-colors">
              {selectedBrands.length > 0
                ? `${selectedBrands.length} marca/e selezionata/e`
                : "Seleziona marca"}
              <span className="material-symbols-outlined text-gray-400">expand_more</span>
            </button>
          </PopoverTrigger>
          <PopoverContent className="w-72 p-0" align="start">
            <div className="max-h-60 overflow-auto">
              {BRANDS.map((brand) => (
                <button
                  key={brand}
                  onClick={() => {
                    if (selectedBrands.includes(brand)) {
                      setSelectedBrands(
                        selectedBrands.filter((b) => b !== brand)
                      );
                    } else {
                      setSelectedBrands([...selectedBrands, brand]);
                    }
                  }}
                  className="w-full text-left px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 transition-colors flex items-center cursor-pointer"
                >
                  <Checkbox
                    checked={selectedBrands.includes(brand)}
                    className="mr-2"
                  />
                  {brand}
                </button>
              ))}
            </div>
          </PopoverContent>
        </Popover>
        {selectedBrands.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-3">
            {selectedBrands.map((brand) => (
              <Badge
                key={brand}
                variant="secondary"
                className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                onClick={() =>
                  setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                }
              >
                {brand}
                <span className="material-symbols-outlined text-sm ml-1">
                  close
                </span>
              </Badge>
            ))}
          </div>
        )}
      </section>

      <hr className="border-gray-200" />

      <section>
        <h3 className="text-lg font-semibold mb-4">Regione</h3>
        <Select
          value={selectedRegion || ""}
          onValueChange={(value) => setSelectedRegion(value || null)}
        >
          <SelectTrigger className="border-gray-200">
            <SelectValue placeholder="Seleziona regione" />
          </SelectTrigger>
          <SelectContent>
            {Object.keys(ITALIAN_REGIONS).map((region) => (
              <SelectItem key={region} value={region}>
                {region}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </section>

      <hr className="border-gray-200" />

      {availableSizes.length > 0 && (
        <section>
          <h3 className="text-lg font-semibold mb-4">Taglia</h3>
          <Select
            value={selectedSize || ""}
            onValueChange={(value) => setSelectedSize(value || null)}
          >
            <SelectTrigger className="border-gray-200">
              <SelectValue placeholder="Seleziona taglia" />
            </SelectTrigger>
            <SelectContent>
              {availableSizes.map((size) => (
                <SelectItem key={size} value={size}>
                  {size}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </section>
      )}

      <hr className="border-gray-200" />

      <section>
        <label className="flex items-center gap-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors">
          <Checkbox
            checked={onlyWithShipping}
            onCheckedChange={(checked) => setOnlyWithShipping(!!checked)}
          />
          <span className="text-sm font-medium text-gray-700">Solo con spedizione</span>
        </label>
      </section>

      {activeFiltersCount > 0 && (
        <button
          onClick={resetFilters}
          className="w-full px-4 py-3 border border-gray-200 rounded-xl text-sm font-medium text-gray-700 hover:bg-gray-50 transition-colors flex items-center justify-center"
        >
          <span className="material-symbols-outlined mr-2">restart_alt</span>
          Reset filtri ({activeFiltersCount})
        </button>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 flex flex-col lg:flex-row gap-8">
        <aside className="hidden lg:block w-64 flex-shrink-0">
          <div className="bg-white p-5 rounded-2xl border border-gray-100 sticky top-24">
            <FilterSidebar />
          </div>
        </aside>

        <div className="lg:hidden mb-4">
          <Sheet open={isMobileFiltersOpen} onOpenChange={setIsMobileFiltersOpen}>
            <SheetTrigger asChild>
              <button className="w-full px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 flex items-center justify-center hover:bg-gray-50 transition-colors">
                <span className="material-symbols-outlined mr-2">tune</span>
                Filtri
                {activeFiltersCount > 0 && (
                  <Badge variant="secondary" className="ml-2 bg-gray-100 text-gray-700">
                    {activeFiltersCount}
                  </Badge>
                )}
              </button>
            </SheetTrigger>
            <SheetContent side="left" className="w-80 overflow-y-auto">
              <SheetHeader>
                <SheetTitle>Filtri</SheetTitle>
              </SheetHeader>
              <div className="mt-6">
                <FilterSidebar />
              </div>
            </SheetContent>
          </Sheet>
        </div>

        <main className="flex-1 space-y-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-slate-900 mb-4">Marketplace</h1>
            <div className="flex flex-col md:flex-row gap-4">
              <div className="relative flex-grow">
                <span className="material-symbols-outlined absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5">search</span>
                <input
                  type="text"
                  placeholder="Cerca pattini, ruote, accessori..."
                  className="w-full pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:ring-2 focus:ring-primary focus:border-transparent outline-none shadow-sm text-sm"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0 no-scrollbar">
                <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 whitespace-nowrap hover:bg-gray-50">
                  <span className="material-symbols-outlined h-4 w-4 text-gray-400">tune</span>
                  <span>Filtri</span>
                </button>
                <div className="relative group">
                  <button className="flex items-center space-x-2 px-4 py-3 bg-white border border-gray-200 rounded-xl text-sm font-medium text-gray-700 whitespace-nowrap hover:bg-gray-50">
                    <span>{selectedCategory ? CATEGORIES.find((c) => c.id === selectedCategory)?.name : "Tutte le categorie"}</span>
                    <span className="material-symbols-outlined h-4 w-4 text-gray-400">expand_more</span>
                  </button>
                  <div className="absolute top-full left-0 mt-2 w-48 bg-white rounded-xl shadow-lg border border-gray-100 hidden group-hover:block z-20 py-2">
                    <button
                      className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-gray-700 hover:text-primary transition-colors"
                      onClick={() => setSelectedCategory(null)}
                    >
                      Tutte le categorie
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.id}
                        className="w-full text-left px-4 py-2 text-sm hover:bg-gray-50 text-gray-700 hover:text-primary transition-colors"
                        onClick={() => setSelectedCategory(cat.id)}
                      >
                        {cat.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {activeFiltersCount > 0 && (
            <div className="flex flex-wrap gap-2">
              {selectedCategory && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setSelectedCategory(null)}
                >
                  {CATEGORIES.find((c) => c.id === selectedCategory)?.name}
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
              {selectedSubcategory && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setSelectedSubcategory(null)}
                >
                  {
                    SUBCATEGORIES[selectedCategory!]?.find(
                      (s) => s.id === selectedSubcategory
                    )?.name
                  }
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
              {(minPrice !== null || maxPrice !== null) && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => {
                    setMinPrice(null);
                    setMaxPrice(null);
                  }}
                >
                  Prezzo: {minPrice ?? 0}€ - {maxPrice ?? "∞"}€
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
              {selectedConditions.map((condition) => (
                <Badge
                  key={condition}
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() =>
                    setSelectedConditions(
                      selectedConditions.filter((c) => c !== condition)
                    )
                  }
                >
                  {condition}
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              ))}
              {selectedBrands.map((brand) => (
                <Badge
                  key={brand}
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() =>
                    setSelectedBrands(selectedBrands.filter((b) => b !== brand))
                  }
                >
                  {brand}
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              ))}
              {selectedRegion && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setSelectedRegion(null)}
                >
                  {selectedRegion}
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
              {selectedSize && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setSelectedSize(null)}
                >
                  Taglia {selectedSize}
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
              {onlyWithShipping && (
                <Badge
                  variant="secondary"
                  className="cursor-pointer bg-gray-100 text-gray-700 hover:bg-gray-200"
                  onClick={() => setOnlyWithShipping(false)}
                >
                  Solo spedizione
                  <span className="material-symbols-outlined text-sm ml-1">close</span>
                </Badge>
              )}
            </div>
          )}

          {loading ? (
            <div className="text-center py-20">
              <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
              <p className="mt-4 text-gray-500">Caricamento prodotti...</p>
            </div>
          ) : products.length > 0 ? (
            <div
              className={cn(
                viewMode === "grid"
                  ? "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
                  : "flex flex-col gap-4"
              )}
            >
              {products.map((product) => {
                const images = product.images?.map((img: any) => img.url) || [];
                const productWithImages = {
                  ...product,
                  imageUrl: images[0] || product.imageUrl,
                  images: images,
                  seller: product.user,
                };
                return (
                  <ProductCard
                    key={product.id}
                    product={productWithImages}
                    viewMode={viewMode}
                  />
                );
              })}
            </div>
          ) : (
            <div className="bg-white rounded-2xl p-12 text-center border border-gray-100">
              <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
                <span className="material-symbols-outlined text-gray-400 h-8 w-8">search</span>
              </div>
              <h3 className="text-lg font-medium text-slate-900 mb-2">Nessun risultato trovato</h3>
              <p className="text-gray-500">Prova a modificare i filtri o la ricerca.</p>
            </div>
          )}

          {totalPages > 1 && (
            <div className="flex items-center justify-center gap-2 pt-10">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="size-10 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-gray-600">chevron_left</span>
              </button>

              {Array.from({ length: totalPages }, (_, i) => i + 1)
                .filter(
                  (page) =>
                    page === 1 ||
                    page === totalPages ||
                    Math.abs(page - currentPage) <= 1
                )
                .map((page, index, array) => (
                  <div key={page} className="flex items-center">
                    {index > 0 && array[index - 1] !== page - 1 && (
                      <span className="px-2 text-gray-400">...</span>
                    )}
                    <button
                      onClick={() => setCurrentPage(page)}
                      className={cn(
                        "size-10 flex items-center justify-center rounded-xl font-medium transition-colors text-sm",
                        currentPage === page
                          ? "bg-primary text-white shadow-lg shadow-primary/20"
                          : "border border-gray-200 hover:bg-gray-50 text-gray-700"
                      )}
                    >
                      {page}
                    </button>
                  </div>
                ))}

              <button
                onClick={() =>
                  setCurrentPage((p) => Math.min(totalPages, p + 1))
                }
                disabled={currentPage === totalPages}
                className="size-10 flex items-center justify-center rounded-xl border border-gray-200 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                <span className="material-symbols-outlined text-gray-600">chevron_right</span>
              </button>
            </div>
          )}
        </main>
      </div>
      <Footer />
    </div>
  );
}

export default function Marketplace() {
  return (
    <Suspense fallback={<div>Caricamento...</div>}>
      <MarketplaceContent />
    </Suspense>
  );
}
