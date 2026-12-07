import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  CheckCircle2,
  Film,
  LayoutGrid,
  Search,
  Sparkles,
  Star,
  X,
} from "lucide-react";
import type {
  DiscoverFilter,
  MarketplaceItem,
  SortOption,
  StoreProfile,
} from "../types/marketplace";
import { ProductCard } from "../components/ProductCard";
import { TikTokForYouFeed } from "../components/TikTokForYouFeed";

interface DiscoverPageProps {
  listings: MarketplaceItem[];
  stores: StoreProfile[];
  favorites: string[];
  activeFilter: DiscoverFilter;
  searchQuery: string;
  onFilterChange: (filter: DiscoverFilter) => void;
  onSearchChange: (val: string) => void;
  onSelectProduct: (item: MarketplaceItem) => void;
  onSelectStore: (storeId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
  onOpenAdvisor: () => void;
}

const FILTER_TABS: { id: DiscoverFilter; label: string }[] = [
  { id: "for-you", label: "For You" },
  { id: "products", label: "Products" },
  { id: "services", label: "Services" },
  { id: "stores", label: "Stores" },
  { id: "deals", label: "Deals" },
  { id: "popular", label: "Popular" },
  { id: "new-arrivals", label: "New Arrivals" },
  { id: "best-sellers", label: "Best Sellers" },
];

export const DiscoverPage: React.FC<DiscoverPageProps> = ({
  listings,
  stores,
  favorites,
  activeFilter,
  searchQuery,
  onFilterChange,
  onSearchChange,
  onSelectProduct,
  onSelectStore,
  onToggleFavorite,
  onAddToCart,
  onOpenAdvisor,
}) => {
  const [sortBy, setSortBy] = useState<SortOption>("recommended");
  const [forYouMode, setForYouMode] = useState<"reels" | "catalog">("reels");

  const filteredStores = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return stores;
    return stores.filter(
      (s) =>
        s.name.toLowerCase().includes(q) ||
        s.category.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    );
  }, [stores, searchQuery]);

  const filteredListings = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    let result = listings.filter((item) => {
      if (activeFilter === "products" && item.kind !== "product") return false;
      if (activeFilter === "services" && item.kind !== "service") return false;
      if (activeFilter === "deals" && !item.isDeal && !item.discountPercent) return false;
      if (activeFilter === "popular" && !item.isPopular) return false;
      if (activeFilter === "new-arrivals" && !item.isNewArrival) return false;
      if (activeFilter === "best-sellers" && !item.isBestSeller) return false;

      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        item.sellerName.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q)
      );
    });

    if (sortBy === "price-asc") {
      result = [...result].sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-desc") {
      result = [...result].sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result = [...result].sort((a, b) => b.rating - a.rating);
    } else if (sortBy === "most-sold") {
      result = [...result].sort((a, b) => b.soldCount - a.soldCount);
    } else if (activeFilter === "for-you") {
      const nonFood = result.filter((i) => i.category !== "Food & Beverage");
      const food = result.filter((i) => i.category === "Food & Beverage");
      const interleaved: MarketplaceItem[] = [];
      let nfIdx = 0;
      let fIdx = 0;
      while (nfIdx < nonFood.length || fIdx < food.length) {
        if (nfIdx < nonFood.length) interleaved.push(nonFood[nfIdx++]);
        if (nfIdx < nonFood.length) interleaved.push(nonFood[nfIdx++]);
        if (fIdx < food.length) interleaved.push(food[fIdx++]);
      }
      result = interleaved;
    }

    return result;
  }, [listings, activeFilter, searchQuery, sortBy]);

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 lg:pt-6 space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h1 className="text-2xl font-extrabold text-[#25232D]">Discover PIBMarket</h1>
            <p className="text-xs sm:text-sm text-[#77718F]">
              Explore products, student services, and verified campus storefronts
            </p>
          </div>
          <button
            type="button"
            onClick={onOpenAdvisor}
            className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#301078] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 self-start transition-colors"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask Campus Advisor</span>
          </button>
        </div>

        {/* Search & Sort Bar */}
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#77718F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search products, services, or sellers..."
              className="w-full h-11 pl-10 pr-10 rounded-xl bg-white border border-[#EDE5FF] text-sm text-[#25232D] focus:border-[#4B20DF] outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange("")}
                aria-label="Clear search"
                className="absolute right-2 top-1/2 -translate-y-1/2 p-1.5 text-[#77718F] hover:text-[#25232D]"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {activeFilter !== "stores" && (
            <div className="relative shrink-0">
              <ArrowUpDown className="w-4 h-4 text-[#4B20DF] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort listings"
                className="h-11 pl-10 pr-8 rounded-xl bg-white border border-[#EDE5FF] text-sm font-semibold text-[#25232D] focus:border-[#4B20DF] outline-none appearance-none cursor-pointer"
              >
                <option value="recommended">Recommended</option>
                <option value="most-sold">Most Sold</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          )}
        </div>

        {/* Category Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
          {FILTER_TABS.map((tab) => {
            const active = activeFilter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onFilterChange(tab.id)}
                className={`min-h-[38px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? "bg-[#4B20DF] text-white shadow-xs"
                    : "bg-white border border-[#EDE5FF] text-[#77718F] hover:text-[#25232D]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Results */}
        {activeFilter === "stores" ? (
          filteredStores.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-10 text-center">
              <p className="font-bold text-[#25232D]">No campus stores matched your search</p>
              <button
                type="button"
                onClick={() => onSearchChange("")}
                className="mt-3 px-4 py-2 rounded-xl bg-[#EDE5FF] text-[#4B20DF] text-xs font-bold"
              >
                Reset Search
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredStores.map((store) => {
                const count = listings.filter((l) => l.storeId === store.id).length;
                return (
                  <button
                    key={store.id}
                    type="button"
                    onClick={() => onSelectStore(store.id)}
                    className="bg-white rounded-2xl border border-[#EDE5FF] p-5 text-left hover:border-[#4B20DF] hover:shadow-sm transition-all flex flex-col justify-between gap-4"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className="w-13 h-13 rounded-2xl text-white font-extrabold text-base flex items-center justify-center shrink-0"
                        style={{ backgroundColor: store.accentColor }}
                      >
                        {store.initials}
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <h2 className="font-bold text-base text-[#25232D] truncate">
                            {store.name}
                          </h2>
                          {store.verified && (
                            <CheckCircle2 className="w-4 h-4 text-[#4B20DF] shrink-0" />
                          )}
                        </div>
                        <p className="text-xs font-medium text-[#4B20DF]">{store.category}</p>
                        <p className="text-xs text-[#77718F] mt-1.5 line-clamp-2">
                          {store.description}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center justify-between pt-3 border-t border-[#EDE5FF] text-xs text-[#77718F] tabular-nums">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#25232D]">
                        <Star className="w-3.5 h-3.5 fill-[#FFB500] text-[#FFB500]" />
                        {store.rating.toFixed(1)} · {store.totalSales} sales
                      </span>
                      <span className="font-bold text-[#4B20DF]">{count} items →</span>
                    </div>
                  </button>
                );
              })}
            </div>
          )
        ) : filteredListings.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EDE5FF] p-10 text-center">
            <p className="font-bold text-[#25232D]">No matching items found</p>
            <p className="text-xs text-[#77718F] mt-1">
              Try another keyword or clear your category filter.
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchChange("");
                onFilterChange("for-you");
              }}
              className="mt-4 px-5 py-2.5 rounded-xl bg-[#4B20DF] text-white text-xs font-bold"
            >
              Show All Marketplace Items
            </button>
          </div>
        ) : activeFilter === "for-you" && !searchQuery.trim() ? (
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="inline-flex p-1 rounded-xl bg-white border border-[#EDE5FF]">
                <button
                  type="button"
                  onClick={() => setForYouMode("reels")}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                    forYouMode === "reels"
                      ? "bg-[#4B20DF] text-white"
                      : "text-[#77718F] hover:text-[#25232D]"
                  }`}
                >
                  <Film className="w-3.5 h-3.5" />
                  <span>Video Feed</span>
                </button>
                <button
                  type="button"
                  onClick={() => setForYouMode("catalog")}
                  className={`min-h-[34px] px-3 rounded-lg text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                    forYouMode === "catalog"
                      ? "bg-[#4B20DF] text-white"
                      : "text-[#77718F] hover:text-[#25232D]"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                  <span>Katalog ({filteredListings.length})</span>
                </button>
              </div>
              <span className="text-[11px] font-medium text-[#77718F] hidden sm:inline">
                Scroll ke atas/bawah untuk ganti video promosi
              </span>
            </div>

            {forYouMode === "reels" ? (
              <TikTokForYouFeed
                listings={listings}
                stores={stores}
                favorites={favorites}
                onSelectProduct={onSelectProduct}
                onSelectStore={onSelectStore}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
              />
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {filteredListings.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    isFavorite={favorites.includes(item.id)}
                    onSelect={onSelectProduct}
                    onToggleFavorite={onToggleFavorite}
                    onAddToCart={onAddToCart}
                    onSelectStore={onSelectStore}
                  />
                ))}
              </div>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {filteredListings.map((item) => (
              <ProductCard
                key={item.id}
                item={item}
                isFavorite={favorites.includes(item.id)}
                onSelect={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onSelectStore={onSelectStore}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
