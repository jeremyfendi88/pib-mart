import React from "react";
import { ArrowLeft, CheckCircle2, MapPin, Phone, Star } from "lucide-react";
import type { MarketplaceItem, StoreProfile } from "../types/marketplace";
import { ProductCard } from "../components/ProductCard";

interface StoreDetailPageProps {
  store: StoreProfile;
  listings: MarketplaceItem[];
  favorites: string[];
  onBack: () => void;
  onSelectProduct: (item: MarketplaceItem) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
}

export const StoreDetailPage: React.FC<StoreDetailPageProps> = ({
  store,
  listings,
  favorites,
  onBack,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
}) => {
  const storeItems = listings.filter((l) => l.storeId === store.id);

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-4 lg:pt-6 space-y-6">
        <button
          type="button"
          onClick={onBack}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#77718F] hover:text-[#4B20DF] transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back</span>
        </button>

        {/* Store Banner */}
        <section className="bg-white rounded-3xl border border-[#EDE5FF] overflow-hidden shadow-xs">
          <div
            className="h-28 sm:h-36 w-full"
            style={{
              background: `linear-gradient(135deg, ${store.accentColor} 0%, #301078 100%)`,
            }}
          />
          <div className="px-5 sm:px-8 pb-6 -mt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div
                className="w-20 h-20 rounded-3xl border-4 border-white text-white font-extrabold text-xl flex items-center justify-center shadow-md shrink-0"
                style={{ backgroundColor: store.accentColor }}
              >
                {store.initials}
              </div>
              <div className="pt-10 sm:pt-0">
                <div className="flex items-center gap-2">
                  <h1 className="text-xl sm:text-2xl font-extrabold text-[#25232D]">
                    {store.name}
                  </h1>
                  {store.verified && (
                    <CheckCircle2 className="w-5 h-5 text-[#4B20DF]" />
                  )}
                </div>
                <p className="text-xs sm:text-sm text-[#77718F]">{store.tagline}</p>
              </div>
            </div>

            <div className="flex items-center gap-5 text-xs sm:text-sm tabular-nums">
              <div>
                <div className="text-[#77718F]">Rating</div>
                <div className="font-extrabold text-[#25232D] inline-flex items-center gap-1">
                  <Star className="w-4 h-4 fill-[#FFB500] text-[#FFB500]" />
                  {store.rating.toFixed(1)}
                </div>
              </div>
              <div>
                <div className="text-[#77718F]">Total Sales</div>
                <div className="font-extrabold text-[#25232D]">{store.totalSales}</div>
              </div>
              <div>
                <div className="text-[#77718F]">Joined</div>
                <div className="font-extrabold text-[#25232D]">{store.memberSince}</div>
              </div>
            </div>
          </div>

          <div className="px-5 sm:px-8 pb-6 pt-2 border-t border-[#EDE5FF] grid grid-cols-1 md:grid-cols-3 gap-4 text-xs text-[#77718F]">
            <p className="md:col-span-2 text-sm text-[#25232D]/85 leading-relaxed">
              {store.description}
            </p>
            <div className="space-y-1.5">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#4B20DF] shrink-0" />
                <span>{store.campusLocation}</span>
              </div>
              <div className="flex items-center gap-2 tabular-nums">
                <Phone className="w-4 h-4 text-[#4B20DF] shrink-0" />
                <span>{store.contactPhone}</span>
              </div>
            </div>
          </div>
        </section>

        {/* Store Listings */}
        <section>
          <h2 className="text-lg font-bold text-[#25232D] mb-4">
            Catalog from {store.name} ({storeItems.length})
          </h2>
          {storeItems.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-8 text-center text-sm text-[#77718F]">
              No active listings in this store yet.
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {storeItems.map((item) => (
                <ProductCard
                  key={item.id}
                  item={item}
                  isFavorite={favorites.includes(item.id)}
                  onSelect={onSelectProduct}
                  onToggleFavorite={onToggleFavorite}
                  onAddToCart={onAddToCart}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  );
};
