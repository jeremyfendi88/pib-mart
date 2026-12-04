import React from "react";
import {
  Bell,
  ChevronRight,
  Search,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Store,
  Tag,
  Briefcase,
  Package,
  CheckCircle2,
  Star,
} from "lucide-react";
import { HERO_BANNER_IMAGE } from "../data/marketplaceData";
import type {
  DiscoverFilter,
  MarketplaceItem,
  PageRoute,
  StoreProfile,
  UserProfile,
} from "../types/marketplace";
import { PIBLogo } from "../components/PIBLogo";
import { ProductCard } from "../components/ProductCard";
import { formatRupiah } from "../utils/format";

interface HomePageProps {
  user: UserProfile | null;
  listings: MarketplaceItem[];
  stores: StoreProfile[];
  favorites: string[];
  cartCount: number;
  unreadCount: number;
  searchQuery: string;
  onSearchChange: (val: string) => void;
  onSubmitSearch: () => void;
  onNavigate: (route: PageRoute) => void;
  onNavigateDiscover: (filter: DiscoverFilter) => void;
  onSelectProduct: (item: MarketplaceItem) => void;
  onSelectStore: (storeId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
  onOpenNotifications: () => void;
  onOpenAdvisor: () => void;
}

export const HomePage: React.FC<HomePageProps> = ({
  user,
  listings,
  stores,
  favorites,
  cartCount,
  unreadCount,
  searchQuery,
  onSearchChange,
  onSubmitSearch,
  onNavigate,
  onNavigateDiscover,
  onSelectProduct,
  onSelectStore,
  onToggleFavorite,
  onAddToCart,
  onOpenNotifications,
  onOpenAdvisor,
}) => {
  const featuredProducts = listings.filter((l) => l.kind === "product").slice(0, 4);
  const featuredServices = listings.filter((l) => l.kind === "service").slice(0, 4);

  const categories: {
    label: string;
    filter: DiscoverFilter;
    icon: React.ReactNode;
    bg: string;
  }[] = [
    {
      label: "Products",
      filter: "products",
      icon: <Package className="w-5 h-5 text-[#4B20DF]" />,
      bg: "bg-[#EDE5FF]",
    },
    {
      label: "Services",
      filter: "services",
      icon: <Briefcase className="w-5 h-5 text-[#301078]" />,
      bg: "bg-[#EDE5FF]",
    },
    {
      label: "Deals",
      filter: "deals",
      icon: <Tag className="w-5 h-5 text-[#D99200]" />,
      bg: "bg-[#FFF6DA]",
    },
    {
      label: "Stores",
      filter: "stores",
      icon: <Store className="w-5 h-5 text-[#4B20DF]" />,
      bg: "bg-[#EDE5FF]",
    },
  ];

  return (
    <div className="pb-24 lg:pb-12">
      {/* Mobile Header */}
      <div className="lg:hidden sticky top-0 z-30 bg-[#F9F7FF]/95 backdrop-blur-md px-4 pt-3 pb-3 border-b border-[#EDE5FF]">
        <div className="flex items-center justify-between gap-3 mb-3">
          <PIBLogo size="sm" />
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenNotifications}
              aria-label="Notifications"
              className="relative min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#EDE5FF] flex items-center justify-center text-[#25232D]"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#FFB500] text-[#25232D] text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {unreadCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("cart")}
              aria-label="Shopping Cart"
              className="relative min-h-[40px] min-w-[40px] rounded-full bg-white border border-[#EDE5FF] flex items-center justify-center text-[#25232D]"
            >
              <ShoppingBag className="w-4 h-4" />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#4B20DF] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              type="button"
              onClick={() => onNavigate("profile")}
              aria-label="User Profile"
              className="w-10 h-10 rounded-full bg-[#301078] text-white text-xs font-bold flex items-center justify-center shrink-0"
            >
              {user?.avatarInitials ?? "PM"}
            </button>
          </div>
        </div>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            onSubmitSearch();
          }}
          className="flex items-center gap-2"
        >
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#77718F] absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search snacks, merch, design services..."
              className="w-full h-11 pl-10 pr-4 rounded-xl bg-white border border-[#EDE5FF] text-sm text-[#25232D] placeholder:text-[#77718F] focus:border-[#4B20DF] outline-none"
            />
          </div>
          <button
            type="button"
            onClick={() => onNavigateDiscover("for-you")}
            aria-label="Open filters"
            className="min-h-[44px] min-w-[44px] rounded-xl bg-[#4B20DF] text-white flex items-center justify-center shrink-0"
          >
            <SlidersHorizontal className="w-4 h-4" />
          </button>
        </form>
      </div>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 lg:pt-6 space-y-8">
        {/* Desktop Search Bar Row */}
        <div className="hidden lg:flex items-center justify-between gap-4">
          <form
            onSubmit={(e) => {
              e.preventDefault();
              onSubmitSearch();
            }}
            className="flex-1 max-w-2xl flex items-center gap-2"
          >
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#77718F] absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => onSearchChange(e.target.value)}
                placeholder="Search Homemade Brownies, PIB Tote Bag, Graphic Design, or campus stores..."
                className="w-full h-11 pl-11 pr-4 rounded-xl bg-white border border-[#EDE5FF] text-sm text-[#25232D] placeholder:text-[#77718F] focus:border-[#4B20DF] outline-none"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-5 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-sm font-bold transition-colors shrink-0"
            >
              Search
            </button>
            <button
              type="button"
              onClick={() => onNavigateDiscover("for-you")}
              aria-label="Filter catalog"
              className="h-11 px-3.5 rounded-xl bg-white border border-[#EDE5FF] hover:border-[#4B20DF] text-[#25232D] inline-flex items-center gap-2 text-sm font-semibold transition-colors shrink-0"
            >
              <SlidersHorizontal className="w-4 h-4 text-[#4B20DF]" />
              <span>Filter</span>
            </button>
          </form>

          <button
            type="button"
            onClick={onOpenAdvisor}
            className="h-11 px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#301078] hover:text-white text-sm font-bold inline-flex items-center gap-2 transition-colors shrink-0"
          >
            <Sparkles className="w-4 h-4" />
            <span>Campus Smart Advisor</span>
          </button>
        </div>

        {/* Hero Banner */}
        <section className="relative rounded-3xl overflow-hidden bg-[#301078] shadow-md min-h-[210px] sm:min-h-[260px] lg:min-h-[300px] flex items-center">
          <img
            src={HERO_BANNER_IMAGE}
            alt="PIB College campus marketplace pop-up booths"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#301078]/95 via-[#301078]/80 to-[#4B20DF]/35" />

          <div className="relative z-10 p-6 sm:p-10 lg:p-12 max-w-xl text-white">
            <p className="text-xs font-semibold text-[#FFB500] tracking-wide mb-2">
              PIB College Community Ecosystem
            </p>
            <h1 className="text-2xl sm:text-4xl font-extrabold leading-tight">
              Your Campus Marketplace
            </h1>
            <p className="mt-2 text-sm sm:text-base font-medium text-white/90">
              Connect. Shop. Grow.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigateDiscover("for-you")}
                className="min-h-[44px] px-6 rounded-xl bg-[#FFB500] hover:bg-[#e6a400] text-[#25232D] font-extrabold text-sm inline-flex items-center gap-2 shadow-md transition-colors"
              >
                <span>Explore Now</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onOpenAdvisor}
                className="lg:hidden min-h-[44px] px-4 rounded-xl bg-white/15 hover:bg-white/25 text-white font-semibold text-xs inline-flex items-center gap-1.5 backdrop-blur-xs transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#FFB500]" />
                <span>Smart Advisor</span>
              </button>
            </div>
          </div>
        </section>

        {/* Main Categories */}
        <section aria-label="Marketplace categories">
          <div className="grid grid-cols-4 gap-2.5 sm:gap-4">
            {categories.map((cat) => (
              <button
                key={cat.label}
                type="button"
                onClick={() => onNavigateDiscover(cat.filter)}
                className="group bg-white rounded-2xl border border-[#EDE5FF] p-3 sm:p-4 flex flex-col sm:flex-row items-center justify-center sm:justify-start gap-2 sm:gap-3.5 hover:border-[#4B20DF] hover:shadow-sm transition-all"
              >
                <div
                  className={`w-11 h-11 rounded-xl ${cat.bg} flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform`}
                >
                  {cat.icon}
                </div>
                <span className="text-xs sm:text-sm font-bold text-[#25232D] whitespace-nowrap">
                  {cat.label}
                </span>
              </button>
            ))}
          </div>
        </section>

        {/* Featured Products */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#25232D]">Featured Products</h2>
              <p className="text-xs text-[#77718F]">Student-crafted favorites ready on campus</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateDiscover("products")}
              className="text-xs sm:text-sm font-bold text-[#4B20DF] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>See All</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredProducts.map((item) => (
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
        </section>

        {/* Special Deals Promotional Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#4B20DF] to-[#301078] p-6 sm:p-8 text-white flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-md">
          <div>
            <p className="text-xs font-bold text-[#FFB500] uppercase tracking-wider">
              Campus Special Deals
            </p>
            <h2 className="text-xl sm:text-2xl font-extrabold mt-1">
              Save up to 25% on Brownies, Tote Bags & Design Kits
            </h2>
            <p className="text-xs sm:text-sm text-white/80 mt-1">
              Free campus hand-off delivery for every PIB College community order.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigateDiscover("deals")}
            className="min-h-[44px] px-6 rounded-xl bg-[#FFB500] hover:bg-[#e6a400] text-[#25232D] font-extrabold text-sm shrink-0 transition-colors"
          >
            Check Deals
          </button>
        </section>

        {/* Featured Services */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#25232D]">Featured Services</h2>
              <p className="text-xs text-[#77718F]">
                Hire talented PIB students for design, media & tutoring
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateDiscover("services")}
              className="text-xs sm:text-sm font-bold text-[#4B20DF] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>Explore Services</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {featuredServices.map((service) => (
              <ProductCard
                key={service.id}
                item={service}
                isFavorite={favorites.includes(service.id)}
                onSelect={onSelectProduct}
                onToggleFavorite={onToggleFavorite}
                onAddToCart={onAddToCart}
                onSelectStore={onSelectStore}
              />
            ))}
          </div>
        </section>

        {/* Featured Stores */}
        <section>
          <div className="flex items-center justify-between mb-4">
            <div>
              <h2 className="text-lg sm:text-xl font-bold text-[#25232D]">Featured Stores</h2>
              <p className="text-xs text-[#77718F]">Verified campus entrepreneurs & communities</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigateDiscover("stores")}
              className="text-xs sm:text-sm font-bold text-[#4B20DF] hover:underline inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>All Stores</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
            {stores.slice(0, 4).map((store) => {
              const storeCount = listings.filter((l) => l.storeId === store.id).length;
              return (
                <button
                  key={store.id}
                  type="button"
                  onClick={() => onSelectStore(store.id)}
                  className="bg-white rounded-2xl border border-[#EDE5FF] p-4 text-left hover:border-[#4B20DF] hover:shadow-sm transition-all flex items-start gap-3.5"
                >
                  <div
                    className="w-12 h-12 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0"
                    style={{ backgroundColor: store.accentColor }}
                  >
                    {store.initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-1.5">
                      <h3 className="font-bold text-sm text-[#25232D] truncate">{store.name}</h3>
                      {store.verified && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#4B20DF] shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-[#77718F] line-clamp-1 mt-0.5">{store.category}</p>
                    <div className="flex items-center gap-2 mt-2 text-xs text-[#77718F] tabular-nums">
                      <span className="inline-flex items-center gap-1 font-semibold text-[#25232D]">
                        <Star className="w-3.5 h-3.5 fill-[#FFB500] text-[#FFB500]" />
                        {store.rating.toFixed(1)}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{storeCount} listings</span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Quick Highlight Strip */}
        <section className="bg-white rounded-2xl border border-[#EDE5FF] p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <h3 className="font-bold text-sm text-[#25232D]">
              Best Seller Today: Homemade Brownies Box
            </h3>
            <p className="text-xs text-[#77718F] mt-0.5">
              Sweet Bites · 1.2k sold · {formatRupiah(35000)} (22% OFF)
            </p>
          </div>
          <button
            type="button"
            onClick={() => {
              const brownies = listings.find((l) => l.id === "prod-brownies-box") ?? listings[0];
              if (brownies) onSelectProduct(brownies);
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold transition-colors shrink-0"
          >
            View Product
          </button>
        </section>
      </main>
    </div>
  );
};
