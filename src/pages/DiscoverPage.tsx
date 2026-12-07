import React, { useMemo, useState } from "react";
import {
  ArrowUpDown,
  CheckCircle2,
  Film,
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
import { formatRupiah } from "../utils/format";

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

const PROMO_VIDEOS = [
  {
    id: "promo-brownies",
    itemId: "prod-brownies-box",
    title: "Freshly Baked Homemade Brownies",
    subtitle: "Promo 22% OFF · Free Campus Hand-Off",
    sellerName: "Sweet Bites",
    badge: "Promo Deal",
    videoSrc: "/assets/videos/promo_brownies.mp4",
    posterSrc: "/src/assets/images/product_brownies_box_1796371953726.jpg",
  },
  {
    id: "promo-tote",
    itemId: "prod-pib-tote",
    title: "PIB Official Heritage Tote Bag",
    subtitle: "14oz Organic Canvas · Fits 15\" Laptop",
    sellerName: "Bali Craft",
    badge: "Campus Merch",
    videoSrc: "/assets/videos/promo_tote.mp4",
    posterSrc: "/src/assets/images/product_pib_tote_bag_1796371954211.jpg",
  },
  {
    id: "promo-design",
    itemId: "serv-graphic-design",
    title: "Fast-Turnaround Campus Design Studio",
    subtitle: "Posters, Event Feeds & Brand Kits",
    sellerName: "Pixel Studio",
    badge: "Creative Service",
    videoSrc: "/assets/videos/promo_design.mp4",
    posterSrc: "/src/assets/images/product_design_studio_1796371955512.jpg",
  },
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
        ) : (
          <div className="space-y-6">
            {activeFilter === "for-you" && !searchQuery.trim() && (
              <section aria-label="Promotional videos" className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center shrink-0">
                      <Film className="w-4 h-4" />
                    </div>
                    <div>
                      <h2 className="text-base sm:text-lg font-extrabold text-[#25232D]">
                        Video Promosi Pilihan
                      </h2>
                      <p className="text-[11px] sm:text-xs text-[#77718F]">
                        Cuplikan produk & layanan unggulan komunitas PIB College
                      </p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-3.5 overflow-x-auto no-scrollbar snap-x pb-1 md:grid md:grid-cols-3 md:gap-5 md:overflow-visible">
                  {PROMO_VIDEOS.map((promo) => {
                    const linkedItem = listings.find((l) => l.id === promo.itemId);
                    return (
                      <div
                        key={promo.id}
                        className="w-[82%] sm:w-[62%] md:w-auto shrink-0 snap-start bg-white rounded-2xl border border-[#EDE5FF] overflow-hidden shadow-xs flex flex-col"
                      >
                        <div className="relative aspect-video bg-[#1E0E4B]">
                          <video
                            src={promo.videoSrc}
                            poster={promo.posterSrc}
                            controls
                            muted
                            loop
                            playsInline
                            preload="metadata"
                            className="w-full h-full object-cover"
                          />
                          <span className="pointer-events-none absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-md bg-[#FFB500] text-[#25232D] text-[10px] font-extrabold shadow-xs">
                            {promo.badge}
                          </span>
                        </div>
                        <div className="p-3.5 flex items-center justify-between gap-3">
                          <div className="min-w-0">
                            <div className="text-[11px] font-semibold text-[#4B20DF] truncate">
                              {promo.sellerName}
                            </div>
                            <h3 className="text-sm font-bold text-[#25232D] truncate">
                              {promo.title}
                            </h3>
                            <p className="text-[11px] text-[#77718F] truncate">
                              {linkedItem ? formatRupiah(linkedItem.price) : promo.subtitle}
                            </p>
                          </div>
                          {linkedItem && (
                            <button
                              type="button"
                              onClick={() => onSelectProduct(linkedItem)}
                              className="min-h-[36px] px-3 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold transition-colors shrink-0"
                            >
                              Lihat
                            </button>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </section>
            )}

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
          </div>
        )}
      </div>
    </div>
  );
};
