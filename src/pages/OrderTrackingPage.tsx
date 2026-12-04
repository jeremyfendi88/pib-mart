import React, { useState } from "react";
import {
  ArrowLeft,
  Check,
  Clock,
  History,
  MapPin,
  Package,
  Truck,
  ChevronRight,
} from "lucide-react";
import type { MarketplaceOrder, OrderStage } from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "../components/ProductVisual";

interface OrderTrackingPageProps {
  orders: MarketplaceOrder[];
  selectedOrderId: string | null;
  onSelectOrder: (orderId: string) => void;
  onAdvanceStage: (orderId: string) => void;
  onBack: () => void;
  onShopMore: () => void;
}

const TRACKING_STAGES: { stage: OrderStage; subtitle: string }[] = [
  { stage: "Order Placed", subtitle: "Order received by PIBMarket seller" },
  { stage: "Being Processed", subtitle: "Seller is preparing & packing your items" },
  { stage: "Shipped", subtitle: "Handed over to PIB campus courier" },
  { stage: "On Delivery", subtitle: "Courier is heading to your campus drop point" },
  { stage: "Delivered", subtitle: "Successfully received by buyer" },
];

export const OrderTrackingPage: React.FC<OrderTrackingPageProps> = ({
  orders,
  selectedOrderId,
  onSelectOrder,
  onAdvanceStage,
  onBack,
  onShopMore,
}) => {
  const [viewTab, setViewTab] = useState<"tracking" | "history">("tracking");

  const activeOrder =
    orders.find((o) => o.id === selectedOrderId) ?? orders[0] ?? null;

  if (!activeOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 pt-8 pb-24 text-center space-y-4">
        <div className="bg-white rounded-3xl border border-[#EDE5FF] p-10 space-y-3">
          <Package className="w-12 h-12 text-[#4B20DF] mx-auto" />
          <h1 className="text-xl font-extrabold text-[#25232D]">No Activity Yet</h1>
          <p className="text-sm text-[#77718F]">
            Once you place an order on PIBMarket, your live campus tracking and purchase history will appear here.
          </p>
          <button
            type="button"
            onClick={onShopMore}
            className="min-h-[44px] px-6 rounded-xl bg-[#4B20DF] text-white text-sm font-bold"
          >
            Explore Products
          </button>
        </div>
      </div>
    );
  }

  const currentStageIndex = TRACKING_STAGES.findIndex(
    (s) => s.stage === activeOrder.stage
  );
  const canAdvance = currentStageIndex < TRACKING_STAGES.length - 1;

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-6">
        <div className="flex items-center justify-between gap-3">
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
                Activity &amp; History
              </h1>
              <p className="text-xs text-[#77718F] tabular-nums">
                {orders.length} order(s) recorded · Live campus tracking &amp; receipts
              </p>
            </div>
          </div>

          {viewTab === "tracking" && canAdvance && (
            <button
              type="button"
              onClick={() => onAdvanceStage(activeOrder.id)}
              className="min-h-[40px] px-3.5 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
            >
              <span>Advance Demo Status</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Activity & History Tabs */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setViewTab("tracking")}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
              viewTab === "tracking"
                ? "bg-[#4B20DF] text-white"
                : "bg-white border border-[#EDE5FF] text-[#77718F] hover:text-[#25232D]"
            }`}
          >
            <Truck className="w-4 h-4" />
            <span>Active Tracking</span>
          </button>
          <button
            type="button"
            onClick={() => setViewTab("history")}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
              viewTab === "history"
                ? "bg-[#4B20DF] text-white"
                : "bg-white border border-[#EDE5FF] text-[#77718F] hover:text-[#25232D]"
            }`}
          >
            <History className="w-4 h-4" />
            <span>Order History ({orders.length})</span>
          </button>
        </div>

        {viewTab === "history" ? (
          <div className="space-y-3">
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white rounded-3xl border border-[#EDE5FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <div className="w-14 h-14 rounded-2xl overflow-hidden border border-[#EDE5FF] shrink-0">
                    <ProductVisual
                      image={ord.items[0]?.image}
                      visualKey={ord.items[0]?.visualKey ?? "tote"}
                      alt={ord.items[0]?.name ?? "Order item"}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-bold text-[#4B20DF] tabular-nums">
                      {ord.id} · {ord.stage}
                    </div>
                    <h2 className="font-bold text-sm text-[#25232D] mt-0.5">
                      {ord.items.map((i) => `${i.name} (×${i.quantity})`).join(", ")}
                    </h2>
                    <div className="text-xs text-[#77718F] mt-1 tabular-nums">
                      {ord.createdAt} · {ord.paymentStatus} ·{" "}
                      <strong className="text-[#25232D]">{formatRupiah(ord.total)}</strong>
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    onSelectOrder(ord.id);
                    setViewTab("tracking");
                  }}
                  className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold inline-flex items-center justify-center gap-1.5 transition-colors shrink-0"
                >
                  <span>View Timeline</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <>

        {/* Order Selector Tabs if multiple orders */}
        {orders.length > 1 && (
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1">
            {orders.map((ord) => (
              <button
                key={ord.id}
                type="button"
                onClick={() => onSelectOrder(ord.id)}
                className={`min-h-[38px] px-4 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 tabular-nums transition-colors ${
                  ord.id === activeOrder.id
                    ? "bg-[#4B20DF] text-white"
                    : "bg-white border border-[#EDE5FF] text-[#77718F] hover:text-[#25232D]"
                }`}
              >
                {ord.id} · {ord.stage}
              </button>
            ))}
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Timeline Column */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-[#EDE5FF]">
              <div>
                <div className="text-xs text-[#77718F]">Order ID</div>
                <div className="text-lg font-extrabold text-[#25232D] tabular-nums">
                  {activeOrder.id}
                </div>
              </div>
              <div className="text-right">
                <div className="text-xs text-[#77718F]">Current Status</div>
                <div className="text-sm font-extrabold text-[#4B20DF]">
                  {activeOrder.stage}
                </div>
              </div>
            </div>

            <div className="space-y-0">
              {TRACKING_STAGES.map((step, idx) => {
                const isDone = idx < currentStageIndex;
                const isCurrent = idx === currentStageIndex;
                const isPending = idx > currentStageIndex;
                const timestamp = activeOrder.stageTimestamps[step.stage];

                return (
                  <div key={step.stage} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 transition-colors ${
                          isDone || isCurrent
                            ? "bg-[#4B20DF] text-white"
                            : "bg-[#F9F7FF] border-2 border-[#EDE5FF] text-[#77718F]"
                        } ${isCurrent ? "ring-4 ring-[#EDE5FF]" : ""}`}
                      >
                        {isDone || (isCurrent && step.stage === "Delivered") ? (
                          <Check className="w-4 h-4" />
                        ) : isCurrent ? (
                          <Truck className="w-4 h-4" />
                        ) : (
                          <span className="text-xs font-bold tabular-nums">{idx + 1}</span>
                        )}
                      </div>
                      {idx < TRACKING_STAGES.length - 1 && (
                        <div
                          className={`w-0.5 flex-1 min-h-[34px] my-1 ${
                            idx < currentStageIndex ? "bg-[#4B20DF]" : "bg-[#EDE5FF]"
                          }`}
                        />
                      )}
                    </div>

                    <div className="pb-6 flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2">
                        <h3
                          className={`text-sm font-bold ${
                            isPending ? "text-[#77718F]" : "text-[#25232D]"
                          }`}
                        >
                          {step.stage}
                        </h3>
                        {timestamp && (
                          <span className="text-[11px] font-medium text-[#77718F] tabular-nums">
                            {timestamp}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-[#77718F] mt-0.5">{step.subtitle}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Order Info & Items */}
          <div className="lg:col-span-5 space-y-4">
            <div className="bg-gradient-to-br from-[#301078] to-[#4B20DF] text-white rounded-3xl p-5 space-y-3 shadow-sm">
              <div className="flex items-center gap-2 text-xs font-bold text-[#FFB500]">
                <Clock className="w-4 h-4" />
                <span>Estimated Arrival</span>
              </div>
              <div className="text-base font-extrabold">
                {activeOrder.stage === "Delivered"
                  ? "Delivered on Campus"
                  : activeOrder.estimatedArrival}
              </div>
              <div className="pt-2 border-t border-white/15 flex items-start gap-2 text-xs text-white/85">
                <MapPin className="w-4 h-4 text-[#FFB500] shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-white">
                    {activeOrder.recipientName} · {activeOrder.recipientPhone}
                  </div>
                  <div className="mt-0.5">{activeOrder.shippingAddress}</div>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 space-y-3">
              <h2 className="font-bold text-sm text-[#25232D]">Order Items</h2>
              <div className="divide-y divide-[#EDE5FF]">
                {activeOrder.items.map((item) => (
                  <div
                    key={item.itemId}
                    className="py-3 first:pt-0 last:pb-0 flex items-center gap-3"
                  >
                    <div className="w-12 h-12 rounded-xl overflow-hidden border border-[#EDE5FF] shrink-0">
                      <ProductVisual
                        image={item.image}
                        visualKey={item.visualKey}
                        alt={item.name}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-bold text-xs text-[#25232D] truncate">
                        {item.name}
                      </div>
                      <div className="text-[11px] text-[#77718F] tabular-nums">
                        {item.sellerName} · Qty {item.quantity}
                      </div>
                    </div>
                    <div className="text-xs font-extrabold text-[#4B20DF] tabular-nums shrink-0">
                      {formatRupiah(item.price * item.quantity)}
                    </div>
                  </div>
                ))}
              </div>
              <div className="pt-3 border-t border-[#EDE5FF] flex items-center justify-between text-sm tabular-nums">
                <span className="font-semibold text-[#77718F]">Total</span>
                <span className="font-extrabold text-[#4B20DF]">
                  {formatRupiah(activeOrder.total)}
                </span>
              </div>
            </div>
          </div>
        </div>
          </>
        )}
      </div>
    </div>
  );
};
