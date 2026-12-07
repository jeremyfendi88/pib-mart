import React from "react";
import { Heart, Plus, Star, CheckCircle2 } from "lucide-react";
import type { MarketplaceItem } from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "./ProductVisual";

interface ProductCardProps {
  item: MarketplaceItem;
  isFavorite: boolean;
  onSelect: (item: MarketplaceItem) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
  onSelectStore?: (storeId: string) => void;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  item,
  isFavorite,
  onSelect,
  onToggleFavorite,
  onAddToCart,
  onSelectStore,
}) => {
  return (
    <article className="group bg-white rounded-2xl border border-[#EDE5FF] shadow-xs hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 flex flex-col overflow-hidden">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <button
          type="button"
          onClick={() => onSelect(item)}
          className="w-full h-full block text-left focus-visible:outline-none"
          aria-label={`View ${item.name}`}
        >
          <ProductVisual
            image={item.image}
            visualKey={item.visualKey}
            alt={item.name}
            className="w-full h-full"
            imageClassName="group-hover:scale-[1.03] transition-transform duration-300"
          />
        </button>

        {item.discountPercent && item.discountPercent > 0 && (
          <span className="absolute top-2.5 left-2.5 bg-[#FFB500] text-[#25232D] text-[11px] font-bold px-2 py-0.5 rounded-md shadow-xs tabular-nums">
            {item.discountPercent}% OFF
          </span>
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onToggleFavorite(item.id);
          }}
          aria-label={isFavorite ? `Remove ${item.name} from saved` : `Save ${item.name}`}
          className="absolute top-2 right-2 min-h-[40px] min-w-[40px] flex items-center justify-center rounded-full bg-white/90 backdrop-blur-xs shadow-xs hover:bg-white transition-colors"
        >
          <Heart
            className={`w-4 h-4 transition-colors ${
              isFavorite ? "fill-[#4B20DF] text-[#4B20DF]" : "text-[#77718F]"
            }`}
          />
        </button>
      </div>

      <div className="p-3 sm:p-3.5 flex flex-col flex-1 justify-between gap-2.5">
        <div>
          <div className="flex items-center gap-1.5 text-xs text-[#77718F] mb-1">
            <button
              type="button"
              onClick={() => onSelectStore?.(item.storeId)}
              className="min-w-0 hover:text-[#4B20DF] font-medium truncate transition-colors inline-flex items-center gap-1"
            >
              <span className="truncate">{item.sellerName}</span>
              {item.sellerVerified && (
                <CheckCircle2 className="w-3.5 h-3.5 text-[#4B20DF] shrink-0" aria-label="Verified PIB Seller" />
              )}
            </button>
            <span aria-hidden="true">·</span>
            <span className="shrink-0">{item.kind === "service" ? "Service" : "Product"}</span>
          </div>

          <button
            type="button"
            onClick={() => onSelect(item)}
            className="text-left w-full"
          >
            <h3 className="font-bold text-sm sm:text-[15px] leading-snug text-[#25232D] group-hover:text-[#4B20DF] transition-colors line-clamp-2">
              {item.name}
            </h3>
          </button>

          <div className="flex items-center gap-1.5 mt-1.5 text-xs text-[#77718F] tabular-nums">
            <Star className="w-3.5 h-3.5 fill-[#FFB500] text-[#FFB500] shrink-0" />
            <span className="font-semibold text-[#25232D]">{item.rating.toFixed(1)}</span>
            <span aria-hidden="true">·</span>
            <span>{item.soldDisplay} sold</span>
          </div>
        </div>

        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-2 pt-1">
          <div className="min-w-0">
            <div className="text-[15px] sm:text-[16px] font-extrabold text-[#4B20DF] tabular-nums leading-tight truncate">
              {formatRupiah(item.price)}
            </div>
            {item.originalPrice && (
              <div className="text-[11px] text-[#77718F] line-through tabular-nums truncate">
                {formatRupiah(item.originalPrice)}
              </div>
            )}
          </div>

          <button
            type="button"
            onClick={() => onAddToCart(item)}
            aria-label={`Add ${item.name} to cart`}
            className="w-full sm:w-auto min-h-[38px] sm:min-h-[40px] px-3 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white font-semibold text-xs inline-flex items-center justify-center gap-1 transition-colors shrink-0 active:scale-[0.97]"
          >
            <Plus className="w-4 h-4" />
            <span>Add</span>
          </button>
        </div>
      </div>
    </article>
  );
};
