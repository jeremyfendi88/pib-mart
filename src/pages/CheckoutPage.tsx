import React, { useState } from "react";
import {
  ArrowLeft,
  Banknote,
  Building2,
  Check,
  CheckCircle2,
  Copy,
  MapPin,
  QrCode,
  ShieldCheck,
  Truck,
} from "lucide-react";
import type { MarketplaceItem, PaymentMethod, UserProfile } from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "../components/ProductVisual";

interface CheckoutPageProps {
  items: { item: MarketplaceItem; quantity: number }[];
  user: UserProfile | null;
  onBack: () => void;
  onUpdateAddress: (updates: { fullName: string; phone: string; campusAddress: string }) => void;
  onPlaceOrder: (payload: {
    items: { item: MarketplaceItem; quantity: number }[];
    paymentMethod: PaymentMethod;
    recipientName: string;
    recipientPhone: string;
    shippingAddress: string;
  }) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({
  items,
  user,
  onBack,
  onUpdateAddress,
  onPlaceOrder,
}) => {
  const [recipientName, setRecipientName] = useState(user?.fullName ?? "Kadek Arya Pratama");
  const [recipientPhone, setRecipientPhone] = useState(user?.phone ?? "+62 812-3456-7890");
  const [shippingAddress, setShippingAddress] = useState(
    user?.campusAddress ?? "PIB College Campus, Main Academic Building Lobby A, Tabanan, Bali"
  );
  const [showAddressModal, setShowAddressModal] = useState(false);

  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>("qris");
  const [qrisConfirmed, setQrisConfirmed] = useState(false);
  const [copiedVa, setCopiedVa] = useState(false);

  const subtotal = items.reduce((sum, entry) => sum + entry.item.price * entry.quantity, 0);
  const shippingFee = 0;
  const total = subtotal + shippingFee;

  const activeStep = paymentMethod ? 2 : 1;
  const steps = ["Checkout", "Payment", "Confirmation", "Done"];

  const handlePlaceOrder = () => {
    if (items.length === 0) return;
    onPlaceOrder({
      items,
      paymentMethod,
      recipientName,
      recipientPhone,
      shippingAddress,
    });
  };

  return (
    <div className="pb-28 lg:pb-12">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-6">
        {/* Top bar */}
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
            <h1 className="text-xl sm:text-2xl font-extrabold text-[#25232D]">Checkout</h1>
            <p className="text-xs text-[#77718F]">Review shipping, select payment, and place order</p>
          </div>
        </div>

        {/* 4-Step Progress Indicator */}
        <div className="bg-white rounded-2xl border border-[#EDE5FF] p-4 sm:p-5">
          <div className="grid grid-cols-4 gap-2">
            {steps.map((label, idx) => {
              const stepNum = idx + 1;
              const completed = stepNum < activeStep;
              const current = stepNum === activeStep;
              return (
                <div key={label} className="flex flex-col items-center text-center gap-1.5">
                  <div className="flex items-center w-full justify-center relative">
                    {idx > 0 && (
                      <div
                        className={`hidden sm:block absolute right-1/2 top-1/2 -translate-y-1/2 w-full h-0.5 -z-0 ${
                          stepNum <= activeStep ? "bg-[#4B20DF]" : "bg-[#EDE5FF]"
                        }`}
                      />
                    )}
                    <div
                      className={`relative z-10 w-8 h-8 rounded-full text-xs font-extrabold flex items-center justify-center tabular-nums transition-colors ${
                        completed
                          ? "bg-[#4B20DF] text-white"
                          : current
                          ? "bg-[#4B20DF] text-white ring-4 ring-[#EDE5FF]"
                          : "bg-[#F9F7FF] text-[#77718F] border border-[#EDE5FF]"
                      }`}
                    >
                      {completed ? <Check className="w-4 h-4" /> : stepNum}
                    </div>
                  </div>
                  <span
                    className={`text-[11px] font-bold ${
                      stepNum <= activeStep ? "text-[#4B20DF]" : "text-[#77718F]"
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-5">
            {/* Shipping Information */}
            <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 space-y-3">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#4B20DF]" />
                  <h2 className="font-bold text-base text-[#25232D]">Shipping Information</h2>
                </div>
                <button
                  type="button"
                  onClick={() => setShowAddressModal(true)}
                  className="text-xs font-bold text-[#4B20DF] hover:underline"
                >
                  Change Address
                </button>
              </div>

              <div className="p-3.5 rounded-2xl bg-[#F9F7FF] border border-[#EDE5FF] space-y-1">
                <div className="text-sm font-bold text-[#25232D]">
                  {recipientName}{" "}
                  <span className="font-medium text-[#77718F] tabular-nums">
                    · {recipientPhone}
                  </span>
                </div>
                <p className="text-xs text-[#25232D]/80 leading-relaxed">{shippingAddress}</p>
              </div>

              <div className="flex items-center justify-between text-xs pt-1">
                <span className="inline-flex items-center gap-1.5 text-[#77718F]">
                  <Truck className="w-4 h-4 text-[#4B20DF]" />
                  <span>Estimated Delivery: Today, 45–60 Mins</span>
                </span>
                <span className="font-bold text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-lg">
                  Free Shipping
                </span>
              </div>
            </section>

            {/* Order Summary Items */}
            <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 space-y-3.5">
              <h2 className="font-bold text-base text-[#25232D]">
                Order Summary ({items.length})
              </h2>
              <div className="divide-y divide-[#EDE5FF]">
                {items.map(({ item, quantity }) => (
                  <div key={item.id} className="py-3 first:pt-0 last:pb-0 flex items-center gap-3.5">
                    <div className="w-16 h-16 rounded-xl overflow-hidden border border-[#EDE5FF] shrink-0">
                      <ProductVisual
                        image={item.image}
                        visualKey={item.visualKey}
                        alt={item.name}
                        className="w-full h-full"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-[11px] text-[#77718F]">{item.sellerName}</div>
                      <div className="font-bold text-sm text-[#25232D] truncate">{item.name}</div>
                      <div className="text-xs text-[#77718F] tabular-nums mt-0.5">
                        {formatRupiah(item.price)} × {quantity}
                      </div>
                    </div>
                    <div className="text-sm font-extrabold text-[#4B20DF] tabular-nums shrink-0">
                      {formatRupiah(item.price * quantity)}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Payment Methods */}
            <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 space-y-3.5">
              <h2 className="font-bold text-base text-[#25232D]">Payment Method</h2>

              <div className="space-y-2.5">
                {/* COD */}
                <label
                  className={`block p-4 rounded-2xl border cursor-pointer transition-all ${
                    paymentMethod === "cod"
                      ? "border-[#4B20DF] bg-[#F9F7FF]"
                      : "border-[#EDE5FF] hover:border-[#4B20DF]/50"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "cod"}
                      onChange={() => setPaymentMethod("cod")}
                      className="w-4 h-4 accent-[#4B20DF]"
                    />
                    <Banknote className="w-5 h-5 text-[#4B20DF] shrink-0" />
                    <div>
                      <div className="font-bold text-sm text-[#25232D]">
                        Cash on Delivery (COD)
                      </div>
                      <div className="text-xs text-[#77718F]">Bayar saat pesanan tiba</div>
                    </div>
                  </div>
                </label>

                {/* Bank Transfer */}
                <div
                  className={`rounded-2xl border transition-all ${
                    paymentMethod === "bank_transfer"
                      ? "border-[#4B20DF] bg-[#F9F7FF]"
                      : "border-[#EDE5FF] hover:border-[#4B20DF]/50"
                  }`}
                >
                  <label className="flex items-center gap-3 p-4 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "bank_transfer"}
                      onChange={() => setPaymentMethod("bank_transfer")}
                      className="w-4 h-4 accent-[#4B20DF]"
                    />
                    <Building2 className="w-5 h-5 text-[#4B20DF] shrink-0" />
                    <div>
                      <div className="font-bold text-sm text-[#25232D]">Bank Transfer</div>
                      <div className="text-xs text-[#77718F]">Transfer ke rekening PIBMarket</div>
                    </div>
                  </label>

                  {paymentMethod === "bank_transfer" && (
                    <div className="px-4 pb-4 pt-1 border-t border-[#EDE5FF]/80 space-y-2 text-xs">
                      <div className="flex items-center justify-between bg-white p-3 rounded-xl border border-[#EDE5FF]">
                        <div>
                          <div className="text-[#77718F]">Bank Mandiri · PIBMarket Escrow</div>
                          <div className="font-extrabold text-sm text-[#25232D] tabular-nums mt-0.5">
                            145-00-2026-8810
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            navigator.clipboard?.writeText("1450020268810");
                            setCopiedVa(true);
                            setTimeout(() => setCopiedVa(false), 1800);
                          }}
                          className="px-3 py-1.5 rounded-lg bg-[#EDE5FF] text-[#4B20DF] font-bold inline-flex items-center gap-1"
                        >
                          <Copy className="w-3.5 h-3.5" />
                          <span>{copiedVa ? "Copied" : "Copy"}</span>
                        </button>
                      </div>
                      <p className="text-[#77718F]">
                        Prototype instruction: Transfer exact amount {formatRupiah(total)} and click Place Order below.
                      </p>
                    </div>
                  )}
                </div>

                {/* QRIS */}
                <div
                  className={`rounded-2xl border transition-all ${
                    paymentMethod === "qris"
                      ? "border-[#4B20DF] bg-[#F9F7FF]"
                      : "border-[#EDE5FF] hover:border-[#4B20DF]/50"
                  }`}
                >
                  <label className="flex items-center gap-3 p-4 cursor-pointer">
                    <input
                      type="radio"
                      name="paymentMethod"
                      checked={paymentMethod === "qris"}
                      onChange={() => setPaymentMethod("qris")}
                      className="w-4 h-4 accent-[#4B20DF]"
                    />
                    <QrCode className="w-5 h-5 text-[#4B20DF] shrink-0" />
                    <div>
                      <div className="font-bold text-sm text-[#25232D]">QRIS Instant</div>
                      <div className="text-xs text-[#77718F]">
                        Scan with GoPay, OVO, Dana, ShopeePay, or Mobile Banking
                      </div>
                    </div>
                  </label>

                  {paymentMethod === "qris" && (
                    <div className="px-4 pb-4 pt-2 border-t border-[#EDE5FF]/80 flex flex-col sm:flex-row items-center gap-4">
                      <div className="bg-white p-3 rounded-2xl border border-[#EDE5FF] shrink-0">
                        <svg
                          width="112"
                          height="112"
                          viewBox="0 0 100 100"
                          fill="none"
                          aria-label="Simulated QRIS Payment Code"
                        >
                          <rect width="100" height="100" rx="8" fill="#FFFFFF" />
                          <rect x="8" y="8" width="26" height="26" rx="4" stroke="#25232D" strokeWidth="5" />
                          <rect x="16" y="16" width="10" height="10" fill="#4B20DF" />
                          <rect x="66" y="8" width="26" height="26" rx="4" stroke="#25232D" strokeWidth="5" />
                          <rect x="74" y="16" width="10" height="10" fill="#4B20DF" />
                          <rect x="8" y="66" width="26" height="26" rx="4" stroke="#25232D" strokeWidth="5" />
                          <rect x="16" y="74" width="10" height="10" fill="#4B20DF" />
                          <rect x="44" y="12" width="12" height="12" fill="#25232D" />
                          <rect x="44" y="34" width="12" height="12" fill="#4B20DF" />
                          <rect x="12" y="44" width="14" height="10" fill="#25232D" />
                          <rect x="34" y="48" width="16" height="14" fill="#25232D" />
                          <rect x="58" y="44" width="12" height="12" fill="#FFB500" />
                          <rect x="76" y="44" width="14" height="14" fill="#25232D" />
                          <rect x="44" y="68" width="14" height="10" fill="#25232D" />
                          <rect x="64" y="66" width="12" height="24" fill="#4B20DF" />
                          <rect x="80" y="74" width="12" height="16" fill="#25232D" />
                        </svg>
                      </div>
                      <div className="space-y-2 text-xs text-center sm:text-left">
                        <div className="font-bold text-[#25232D]">
                          PIBMarket Campus QRIS (Demo Simulation)
                        </div>
                        <p className="text-[#77718F]">
                          Amount due: <strong className="text-[#4B20DF] tabular-nums">{formatRupiah(total)}</strong>. This is a prototype simulation—no real funds are charged.
                        </p>
                        <button
                          type="button"
                          onClick={() => setQrisConfirmed((v) => !v)}
                          className={`min-h-[36px] px-3.5 rounded-xl text-xs font-bold inline-flex items-center gap-1.5 transition-colors ${
                            qrisConfirmed
                              ? "bg-emerald-600 text-white"
                              : "bg-[#EDE5FF] text-[#4B20DF]"
                          }`}
                        >
                          <CheckCircle2 className="w-4 h-4" />
                          <span>
                            {qrisConfirmed
                              ? "QRIS Payment Simulated"
                              : "Simulate QRIS Payment"}
                          </span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            </section>
          </div>

          {/* Right Total & Trust Card */}
          <aside className="lg:col-span-5 space-y-4 lg:sticky lg:top-24">
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-4">
              <h2 className="font-bold text-base text-[#25232D]">Checkout Total</h2>
              <div className="space-y-2.5 text-sm border-b border-[#EDE5FF] pb-4 tabular-nums">
                <div className="flex justify-between text-[#77718F]">
                  <span>Subtotal</span>
                  <span className="font-semibold text-[#25232D]">{formatRupiah(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[#77718F]">
                  <span>Campus Delivery</span>
                  <span className="font-bold text-emerald-700">Free</span>
                </div>
              </div>

              <div className="flex items-center justify-between tabular-nums">
                <span className="font-bold text-sm text-[#25232D]">Total Payment</span>
                <span className="text-2xl font-extrabold text-[#4B20DF]">
                  {formatRupiah(total)}
                </span>
              </div>

              <button
                type="button"
                onClick={handlePlaceOrder}
                className="w-full h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm shadow-md shadow-[#4B20DF]/20 transition-colors"
              >
                Place Order
              </button>
            </div>

            <div className="bg-[#EDE5FF]/55 rounded-2xl border border-[#EDE5FF] p-4 flex items-start gap-3">
              <ShieldCheck className="w-5 h-5 text-[#4B20DF] shrink-0 mt-0.5" />
              <div>
                <div className="text-xs font-bold text-[#301078]">
                  Transaksi aman dan terpercaya
                </div>
                <div className="text-xs text-[#77718F] mt-0.5">
                  Didukung oleh komunitas PIB
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>

      {/* Change Address Modal */}
      {showAddressModal && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAddressModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl p-6 border border-[#EDE5FF] shadow-xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-lg font-bold text-[#25232D]">Update Campus Address</h2>
            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Recipient Name
                </label>
                <input
                  type="text"
                  value={recipientName}
                  onChange={(e) => setRecipientName(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  value={recipientPhone}
                  onChange={(e) => setRecipientPhone(e.target.value)}
                  className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Complete Campus / Delivery Address
                </label>
                <textarea
                  rows={3}
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  className="w-full p-3 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>
            </div>
            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setShowAddressModal(false)}
                className="min-h-[40px] px-4 rounded-xl text-xs font-semibold text-[#77718F]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={() => {
                  onUpdateAddress({
                    fullName: recipientName,
                    phone: recipientPhone,
                    campusAddress: shippingAddress,
                  });
                  setShowAddressModal(false);
                }}
                className="min-h-[40px] px-5 rounded-xl bg-[#4B20DF] text-white text-xs font-bold"
              >
                Save Address
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
