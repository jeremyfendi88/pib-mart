import React from "react";
import { Check, CheckCircle2, MapPin, PackageCheck, ArrowRight } from "lucide-react";
import type { MarketplaceOrder } from "../types/marketplace";
import { formatRupiah } from "../utils/format";

interface OrderConfirmationPageProps {
  order: MarketplaceOrder;
  onTrackOrder: (orderId: string) => void;
  onContinueShopping: () => void;
}

export const OrderConfirmationPage: React.FC<OrderConfirmationPageProps> = ({
  order,
  onTrackOrder,
  onContinueShopping,
}) => {
  const paymentLabel =
    order.paymentMethod === "cod"
      ? "Cash on Delivery (COD)"
      : order.paymentMethod === "bank_transfer"
      ? "Bank Transfer (PIBMarket)"
      : "QRIS Instant";

  const steps = ["Checkout", "Payment", "Confirmation", "Done"];

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-6 lg:pt-10 space-y-6">
        {/* Progress Indicator at Confirmation / Done */}
        <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4">
          <div className="grid grid-cols-4 gap-2">
            {steps.map((label, idx) => (
              <div key={label} className="flex flex-col items-center text-center gap-1.5">
                <div className="w-8 h-8 rounded-full bg-[#4B20DF] text-white text-xs font-extrabold flex items-center justify-center">
                  {idx < 3 ? <Check className="w-4 h-4" /> : "4"}
                </div>
                <span className="text-[11px] font-bold text-[#4B20DF]">{label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Success Card */}
        <div className="bg-white rounded-3xl border border-[#EDE5FF] p-6 sm:p-8 text-center space-y-4 shadow-xs">
          <div className="w-16 h-16 rounded-full bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center mx-auto">
            <CheckCircle2 className="w-9 h-9" />
          </div>
          <div>
            <p className="text-xs font-bold text-[#4B20DF] uppercase tracking-wider">
              Order Confirmed
            </p>
            <h1 className="text-2xl font-extrabold text-[#25232D] mt-1">
              Thank You for Supporting PIB Sellers!
            </h1>
            <p className="text-sm text-[#77718F] mt-1">
              Order ID <strong className="text-[#25232D] tabular-nums">{order.id}</strong> has been sent to the seller.
            </p>
          </div>

          <div className="bg-[#F9F7FF] rounded-2xl border border-[#EDE5FF] p-4 text-left space-y-3 text-xs sm:text-sm">
            <div className="flex items-center justify-between">
              <span className="text-[#77718F]">Payment Method</span>
              <span className="font-bold text-[#25232D]">{paymentLabel}</span>
            </div>
            <div className="flex items-center justify-between tabular-nums">
              <span className="text-[#77718F]">Total Paid</span>
              <span className="font-extrabold text-[#4B20DF]">{formatRupiah(order.total)}</span>
            </div>
            <div className="pt-2 border-t border-[#EDE5FF] flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#4B20DF] shrink-0 mt-0.5" />
              <div>
                <div className="font-bold text-[#25232D]">
                  {order.recipientName} · {order.recipientPhone}
                </div>
                <div className="text-xs text-[#77718F] mt-0.5">{order.shippingAddress}</div>
              </div>
            </div>
          </div>

          {/* Item Breakdown */}
          <div className="text-left space-y-2 pt-2">
            <h2 className="text-xs font-bold text-[#77718F] uppercase tracking-wider">
              Items Ordered
            </h2>
            {order.items.map((entry) => (
              <div
                key={entry.itemId}
                className="flex items-center justify-between text-sm py-1.5 border-b border-[#EDE5FF] last:border-b-0 tabular-nums"
              >
                <span className="text-[#25232D] font-semibold">
                  {entry.name} × {entry.quantity}
                </span>
                <span className="font-bold text-[#25232D]">
                  {formatRupiah(entry.price * entry.quantity)}
                </span>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-3">
            <button
              type="button"
              onClick={() => onTrackOrder(order.id)}
              className="h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm inline-flex items-center justify-center gap-2 shadow-md shadow-[#4B20DF]/20 transition-colors"
            >
              <PackageCheck className="w-4 h-4" />
              <span>Track Order</span>
            </button>
            <button
              type="button"
              onClick={onContinueShopping}
              className="h-12 rounded-xl bg-[#EDE5FF] hover:bg-[#DFD2FF] text-[#4B20DF] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
