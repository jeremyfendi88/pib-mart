import React, { useState } from "react";
import {
  ArrowLeft,
  DollarSign,
  Package,
  ShoppingCart,
  Sparkles,
  TrendingUp,
} from "lucide-react";
import type {
  MarketplaceItem,
  MarketplaceOrder,
  StoreProfile,
} from "../types/marketplace";
import { PIBLogo } from "../components/PIBLogo";
import { formatRupiah } from "../utils/format";

interface SellerDashboardPageProps {
  userStore: StoreProfile | null;
  listings: MarketplaceItem[];
  orders: MarketplaceOrder[];
  onBack: () => void;
  onOpenSellerAdvisor: () => void;
}

const REVENUE_SERIES_7D = [
  { label: "Mon", revenue: 245000, orders: 6 },
  { label: "Tue", revenue: 380000, orders: 9 },
  { label: "Wed", revenue: 310000, orders: 7 },
  { label: "Thu", revenue: 520000, orders: 12 },
  { label: "Fri", revenue: 690000, orders: 16 },
  { label: "Sat", revenue: 460000, orders: 10 },
  { label: "Sun", revenue: 415000, orders: 9 },
];

const REVENUE_SERIES_30D = [
  { label: "Wk 1", revenue: 1850000, orders: 41 },
  { label: "Wk 2", revenue: 2420000, orders: 54 },
  { label: "Wk 3", revenue: 2910000, orders: 65 },
  { label: "Wk 4", revenue: 3480000, orders: 78 },
];

export const SellerDashboardPage: React.FC<SellerDashboardPageProps> = ({
  userStore,
  listings,
  orders,
  onBack,
  onOpenSellerAdvisor,
}) => {
  const [range, setRange] = useState<"7d" | "30d">("7d");
  const chartData = range === "7d" ? REVENUE_SERIES_7D : REVENUE_SERIES_30D;
  const maxVal = Math.max(...chartData.map((d) => d.revenue));

  const storeListings = userStore
    ? listings.filter((l) => l.storeId === userStore.id)
    : listings.slice(0, 4);

  const liveOrderRevenue = orders.reduce((sum, o) => sum + o.total, 0);
  const totalRevenue =
    (range === "7d" ? 3020000 : 10660000) + liveOrderRevenue;
  const totalOrdersCount = (range === "7d" ? 69 : 238) + orders.length;
  const totalSalesUnits = (range === "7d" ? 112 : 410) + orders.reduce((s, o) => s + o.items.length, 0);

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={onBack}
              aria-label="Back to My Store"
              className="min-h-[40px] min-w-[40px] rounded-xl bg-white border border-[#EDE5FF] flex items-center justify-center text-[#25232D]"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div>
              <div className="flex items-center gap-2.5 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-extrabold text-[#25232D]">
                  Seller Dashboard
                </h1>
                <PIBLogo size="sm" />
              </div>
              <p className="text-xs text-[#77718F]">
                {userStore?.name ?? "Campus Store"} · Real-time revenue & listing analytics
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onOpenSellerAdvisor}
            className="min-h-[42px] px-4 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-xs font-bold inline-flex items-center gap-2 self-start transition-colors"
          >
            <Sparkles className="w-4 h-4 text-[#FFB500]" />
            <span>Seller Growth Advisor</span>
          </button>
        </div>

        {/* KPI Cards */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-4">
          <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#77718F]">
              <span>Total Revenue</span>
              <DollarSign className="w-4 h-4 text-[#4B20DF]" />
            </div>
            <div className="text-lg sm:text-2xl font-extrabold text-[#4B20DF] mt-2 tabular-nums">
              {formatRupiah(totalRevenue)}
            </div>
            <div className="text-[11px] font-semibold text-emerald-700 mt-1 tabular-nums">
              +18.4% vs prior period
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#77718F]">
              <span>Total Orders</span>
              <ShoppingCart className="w-4 h-4 text-[#4B20DF]" />
            </div>
            <div className="text-lg sm:text-2xl font-extrabold text-[#25232D] mt-2 tabular-nums">
              {totalOrdersCount}
            </div>
            <div className="text-[11px] text-[#77718F] mt-1 tabular-nums">
              98.5% on-time campus hand-off
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#77718F]">
              <span>Total Sales</span>
              <TrendingUp className="w-4 h-4 text-[#FFB500]" />
            </div>
            <div className="text-lg sm:text-2xl font-extrabold text-[#25232D] mt-2 tabular-nums">
              {totalSalesUnits} units
            </div>
            <div className="text-[11px] text-[#77718F] mt-1">
              Repeat campus buyers: 64%
            </div>
          </div>

          <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4 sm:p-5">
            <div className="flex items-center justify-between text-xs font-medium text-[#77718F]">
              <span>Total Products</span>
              <Package className="w-4 h-4 text-[#4B20DF]" />
            </div>
            <div className="text-lg sm:text-2xl font-extrabold text-[#25232D] mt-2 tabular-nums">
              {storeListings.length}
            </div>
            <div className="text-[11px] text-[#77718F] mt-1">
              Active on PIBMarket
            </div>
          </div>
        </section>

        {/* Revenue Statistics Chart + Product Performance */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <section className="lg:col-span-7 bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between gap-2">
              <div>
                <h2 className="font-bold text-base text-[#25232D]">Revenue Statistics</h2>
                <p className="text-xs text-[#77718F]">Campus transaction volume in IDR</p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-[#F9F7FF] border border-[#EDE5FF]">
                <button
                  type="button"
                  onClick={() => setRange("7d")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    range === "7d" ? "bg-[#4B20DF] text-white" : "text-[#77718F]"
                  }`}
                >
                  7 Days
                </button>
                <button
                  type="button"
                  onClick={() => setRange("30d")}
                  className={`px-3 py-1 rounded-lg text-xs font-bold transition-colors ${
                    range === "30d" ? "bg-[#4B20DF] text-white" : "text-[#77718F]"
                  }`}
                >
                  30 Days
                </button>
              </div>
            </div>

            <div className="h-56 flex items-end justify-between gap-3 pt-4">
              {chartData.map((bar) => {
                const heightPct = Math.max(14, Math.round((bar.revenue / maxVal) * 100));
                return (
                  <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                    <span className="text-[10px] font-bold text-[#4B20DF] tabular-nums opacity-80 group-hover:opacity-100">
                      {Math.round(bar.revenue / 1000)}k
                    </span>
                    <div className="w-full max-w-[44px] bg-[#F9F7FF] rounded-t-xl h-full flex items-end overflow-hidden">
                      <div
                        className="w-full rounded-t-xl bg-gradient-to-t from-[#301078] to-[#4B20DF] group-hover:from-[#4B20DF] group-hover:to-[#FFB500] transition-all duration-300"
                        style={{ height: `${heightPct}%` }}
                      />
                    </div>
                    <span className="text-xs font-semibold text-[#77718F]">{bar.label}</span>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Product Performance */}
          <section className="lg:col-span-5 bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-4">
            <div>
              <h2 className="font-bold text-base text-[#25232D]">Product Performance</h2>
              <p className="text-xs text-[#77718F]">Top performing listings by campus demand</p>
            </div>

            <div className="space-y-3.5">
              {storeListings.slice(0, 4).map((item, idx) => {
                const barWidth = Math.max(25, 95 - idx * 18);
                return (
                  <div key={item.id} className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#25232D] truncate pr-2">{item.name}</span>
                      <span className="font-bold text-[#4B20DF] tabular-nums shrink-0">
                        {formatRupiah(item.price)}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-[#F9F7FF] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[#4B20DF]"
                        style={{ width: `${barWidth}%` }}
                      />
                    </div>
                    <div className="flex justify-between text-[11px] text-[#77718F] tabular-nums">
                      <span>Stock: {item.stock}</span>
                      <span>Rating: {item.rating.toFixed(1)} ★</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>

        {/* Recent Transactions */}
        <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-4 overflow-x-auto">
          <h2 className="font-bold text-base text-[#25232D]">Recent Transactions</h2>
          <table className="w-full text-left border-collapse min-w-[560px]">
            <thead>
              <tr className="border-b border-[#EDE5FF] text-[11px] font-bold text-[#77718F]">
                <th className="py-2.5 pr-4">Order ID</th>
                <th className="py-2.5 pr-4">Buyer</th>
                <th className="py-2.5 pr-4">Items</th>
                <th className="py-2.5 pr-4">Status</th>
                <th className="py-2.5 text-right">Amount</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#EDE5FF] text-xs tabular-nums">
              {orders.map((ord) => (
                <tr key={ord.id}>
                  <td className="py-3 pr-4 font-bold text-[#4B20DF]">{ord.id}</td>
                  <td className="py-3 pr-4 font-semibold text-[#25232D]">{ord.recipientName}</td>
                  <td className="py-3 pr-4 text-[#77718F]">
                    {ord.items.map((i) => `${i.name} (×${i.quantity})`).join(", ")}
                  </td>
                  <td className="py-3 pr-4 font-semibold text-[#25232D]">{ord.stage}</td>
                  <td className="py-3 text-right font-extrabold text-[#25232D]">
                    {formatRupiah(ord.total)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};
