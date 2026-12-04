import React from "react";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import type { CartItem, MarketplaceItem } from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "../components/ProductVisual";

interface CartPageProps {
  cart: CartItem[];
  listings: MarketplaceItem[];
  onBack: () => void;
  onExplore: () => void;
  onUpdateQty: (itemId: string, delta: number) => void;
  onRemove: (itemId: string) => void;
  onToggleSelect: (itemId: string) => void;
  onToggleSelectAll: (selected: boolean) => void;
  onCheckout: () => void;
  onSelectProduct: (item: MarketplaceItem) => void;
}

export const CartPage: React.FC<CartPageProps> = ({
  cart,
  listings,
  onBack,
  onExplore,
  onUpdateQty,
  onRemove,
  onToggleSelect,
  onToggleSelectAll,
  onCheckout,
  onSelectProduct,
}) => {
  const enriched = cart
    .map((c) => ({
      cartItem: c,
      product: listings.find((l) => l.id === c.itemId),
    }))
    .filter((entry): entry is { cartItem: CartItem; product: MarketplaceItem } => Boolean(entry.product));

  const allSelected = enriched.length > 0 && enriched.every((e) => e.cartItem.selected);
  const selectedEntries = enriched.filter((e) => e.cartItem.selected);
  const subtotal = selectedEntries.reduce(
    (sum, e) => sum + e.product.price * e.cartItem.quantity,
    0
  );
  const shippingFee = 0; // Free campus delivery
  const total = subtotal + shippingFee;

  return (
    <div className="pb-28 lg:pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-[#EDE5FF] flex items-center justify-center text-[#25232D]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold text-[#25232D]">
                Shopping Cart
              </h1>
              <p className="text-xs text-[#77718F] tabular-nums">
                {enriched.length} item(s) in your campus bag
              </p>
            </div>
          </div>

          {enriched.length > 0 && (
            <label className="inline-flex items-center gap-2 text-xs font-bold text-[#25232D] cursor-pointer">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={(e) => onToggleSelectAll(e.target.checked)}
                className="w-4 h-4 accent-[#4B20DF] rounded"
              />
              <span>Select All</span>
            </label>
          )}
        </div>

        {enriched.length === 0 ? (
          <div className="bg-white rounded-3xl border border-[#EDE5FF] p-10 text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center mx-auto">
              <ShoppingBag className="w-8 h-8" />
            </div>
            <h2 className="text-lg font-bold text-[#25232D]">Your cart is empty</h2>
            <p className="text-xs sm:text-sm text-[#77718F] max-w-sm mx-auto">
              Discover fresh homemade brownies, specialty coffee, campus merch, and student creative services.
            </p>
            <button
              type="button"
              onClick={onExplore}
              className="min-h-[44px] px-6 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-sm font-bold transition-colors"
            >
              Browse Marketplace
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            <div className="lg:col-span-8 space-y-3">
              {enriched.map(({ cartItem, product }) => (
                <div
                  key={product.id}
                  className="bg-white rounded-2xl border border-[#EDE5FF] p-4 flex items-center gap-3.5"
                >
                  <input
                    type="checkbox"
                    checked={cartItem.selected}
                    onChange={() => onToggleSelect(product.id)}
                    aria-label={`Select ${product.name}`}
                    className="w-4 h-4 accent-[#4B20DF] rounded shrink-0"
                  />

                  <button
                    type="button"
                    onClick={() => onSelectProduct(product)}
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#EDE5FF]"
                  >
                    <ProductVisual
                      image={product.image}
                      visualKey={product.visualKey}
                      alt={product.name}
                      className="w-full h-full"
                    />
                  </button>

                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-medium text-[#77718F]">
                      {product.sellerName}
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProduct(product)}
                      className="text-left"
                    >
                      <h3 className="font-bold text-sm text-[#25232D] truncate hover:text-[#4B20DF]">
                        {product.name}
                      </h3>
                    </button>
                    <div className="text-sm font-extrabold text-[#4B20DF] mt-1 tabular-nums">
                      {formatRupiah(product.price)}
                    </div>

                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center border border-[#EDE5FF] rounded-xl bg-[#F9F7FF]">
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, -1)}
                          aria-label="Decrease quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#25232D] hover:bg-[#EDE5FF] rounded-l-xl"
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span className="w-8 text-center text-xs font-bold tabular-nums">
                          {cartItem.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateQty(product.id, 1)}
                          aria-label="Increase quantity"
                          className="w-8 h-8 flex items-center justify-center text-[#25232D] hover:bg-[#EDE5FF] rounded-r-xl"
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Remove ${product.name}`}
                        className="min-h-[36px] min-w-[36px] rounded-xl text-[#77718F] hover:text-red-600 hover:bg-red-50 flex items-center justify-center transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Summary Card */}
            <aside className="lg:col-span-4 bg-white rounded-3xl border border-[#EDE5FF] p-5 space-y-4 lg:sticky lg:top-24">
              <h2 className="font-bold text-base text-[#25232D]">Payment Summary</h2>
              <div className="space-y-2.5 text-sm border-b border-[#EDE5FF] pb-4 tabular-nums">
                <div className="flex justify-between text-[#77718F]">
                  <span>Selected Items ({selectedEntries.length})</span>
                  <span className="font-semibold text-[#25232D]">{formatRupiah(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#77718F]">
                  <span>Campus Shipping Fee</span>
                  <span className="font-bold text-emerald-700">Free</span>
                </div>
              </div>

              <div className="flex items-center justify-between tabular-nums">
                <span className="font-bold text-sm text-[#25232D]">Total Payment</span>
                <span className="text-xl font-extrabold text-[#4B20DF]">
                  {formatRupiah(total)}
                </span>
              </div>

              <button
                type="button"
                disabled={selectedEntries.length === 0}
                onClick={onCheckout}
                className="w-full h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] disabled:bg-[#EDE5FF] disabled:text-[#77718F] text-white font-bold text-sm shadow-md shadow-[#4B20DF]/20 transition-colors"
              >
                Checkout ({selectedEntries.length})
              </button>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
};
