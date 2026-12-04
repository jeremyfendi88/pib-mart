import React, { useState } from "react";
import {
  ArrowLeft,
  CheckCircle2,
  Heart,
  MessageCircle,
  Send,
  ShoppingBag,
  Star,
  Store,
  X,
} from "lucide-react";
import type {
  AccountType,
  MarketplaceItem,
  ReviewItem,
  SellerChatMessage,
  StoreProfile,
  UserProfile,
} from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "../components/ProductVisual";

interface ProductDetailPageProps {
  item: MarketplaceItem;
  store: StoreProfile | undefined;
  user: UserProfile | null;
  reviews: ReviewItem[];
  isFavorite: boolean;
  chatMessages: SellerChatMessage[];
  onBack: () => void;
  onVisitStore: (storeId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem, qty: number) => void;
  onBuyNow: (item: MarketplaceItem, qty: number) => void;
  onAddReview: (
    productId: string,
    review: { authorName: string; authorRole: AccountType; rating: number; comment: string }
  ) => void;
  onSendMessage: (storeId: string, storeName: string, text: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  item,
  store,
  user,
  reviews,
  isFavorite,
  chatMessages,
  onBack,
  onVisitStore,
  onToggleFavorite,
  onAddToCart,
  onBuyNow,
  onAddReview,
  onSendMessage,
}) => {
  const [activeSlide, setActiveSlide] = useState(0);
  const [qty, setQty] = useState(1);
  const [showChat, setShowChat] = useState(false);
  const [chatInput, setChatInput] = useState("");
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState("");

  const totalReviews = item.reviewCount + Math.max(0, reviews.length - 3);

  const gallerySlides = [
    { id: "main", label: "Studio View", zoom: false },
    { id: "detail", label: "Texture Close-up", zoom: true },
    { id: "specs", label: "Campus Pack", zoom: false, isCard: true },
  ];

  const handleChatSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    onSendMessage(item.storeId, item.sellerName, chatInput.trim());
    setChatInput("");
  };

  const handleReviewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    onAddReview(item.id, {
      authorName: user?.fullName ?? "PIB Community Member",
      authorRole: user?.accountType ?? "Student",
      rating: reviewRating,
      comment: reviewComment.trim(),
    });
    setReviewComment("");
    setShowReviewForm(false);
  };

  return (
    <div className="pb-28 lg:pb-12">
      {/* Mobile sticky top bar */}
      <div className="lg:hidden sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-[#EDE5FF] px-4 h-14 flex items-center justify-between">
        <button
          type="button"
          onClick={onBack}
          aria-label="Go back"
          className="min-h-[40px] min-w-[40px] -ml-2 flex items-center justify-center text-[#25232D]"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        <span className="text-sm font-bold text-[#25232D] truncate px-2">
          {item.name}
        </span>
        <button
          type="button"
          onClick={() => onToggleFavorite(item.id)}
          aria-label={isFavorite ? "Remove from saved" : "Save item"}
          className="min-h-[40px] min-w-[40px] -mr-2 flex items-center justify-center"
        >
          <Heart
            className={`w-5 h-5 ${
              isFavorite ? "fill-[#4B20DF] text-[#4B20DF]" : "text-[#77718F]"
            }`}
          />
        </button>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8">
        <button
          type="button"
          onClick={onBack}
          className="hidden lg:inline-flex items-center gap-2 text-sm font-semibold text-[#77718F] hover:text-[#4B20DF] mb-5 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Marketplace</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Gallery */}
          <div className="lg:col-span-6 space-y-3 lg:sticky lg:top-24">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden bg-white border border-[#EDE5FF] shadow-xs">
              {activeSlide === 2 ? (
                <div className="w-full h-full bg-gradient-to-br from-[#301078] via-[#4B20DF] to-[#6B42F5] text-white p-8 flex flex-col justify-between">
                  <div className="text-xs font-bold text-[#FFB500] uppercase tracking-wider">
                    PIBMarket Quality Guarantee
                  </div>
                  <div>
                    <h3 className="text-2xl font-extrabold">{item.name}</h3>
                    <p className="text-sm text-white/85 mt-2">
                      Prepared & delivered directly by {item.sellerName} within PIB College campus.
                    </p>
                  </div>
                  <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/15 text-xs">
                    {item.specs.slice(0, 2).map((s) => (
                      <div key={s.label}>
                        <div className="text-white/65">{s.label}</div>
                        <div className="font-bold mt-0.5">{s.value}</div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <ProductVisual
                  image={item.image}
                  visualKey={item.visualKey}
                  alt={item.name}
                  className="w-full h-full"
                  imageClassName={
                    activeSlide === 1
                      ? "scale-125 transition-transform duration-300"
                      : "transition-transform duration-300"
                  }
                />
              )}

              {item.discountPercent && (
                <span className="absolute top-4 left-4 bg-[#FFB500] text-[#25232D] text-xs font-extrabold px-2.5 py-1 rounded-lg shadow-xs tabular-nums">
                  {item.discountPercent}% OFF
                </span>
              )}
            </div>

            {/* Thumbnails */}
            <div className="grid grid-cols-3 gap-3">
              {gallerySlides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setActiveSlide(idx)}
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden border-2 transition-all ${
                    activeSlide === idx
                      ? "border-[#4B20DF] shadow-sm"
                      : "border-[#EDE5FF] opacity-75 hover:opacity-100"
                  }`}
                >
                  {slide.isCard ? (
                    <div className="w-full h-full bg-[#301078] text-white flex flex-col items-center justify-center p-2 text-center">
                      <span className="text-[11px] font-bold text-[#FFB500]">Specs</span>
                      <span className="text-[10px] text-white/85 mt-0.5">Campus Pack</span>
                    </div>
                  ) : (
                    <ProductVisual
                      image={item.image}
                      visualKey={item.visualKey}
                      alt={slide.label}
                      className="w-full h-full"
                      imageClassName={slide.zoom ? "scale-125" : ""}
                    />
                  )}
                </button>
              ))}
            </div>
          </div>

          {/* Right Contiguous Purchase & Info Module */}
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <div className="text-xs font-semibold text-[#4B20DF]">
                    {item.category} · {item.kind === "service" ? "Campus Service" : "Campus Product"}
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-extrabold text-[#25232D] mt-1">
                    {item.name}
                  </h1>
                </div>
                <button
                  type="button"
                  onClick={() => onToggleFavorite(item.id)}
                  aria-label="Toggle favorite"
                  className="hidden lg:flex min-h-[42px] min-w-[42px] rounded-xl border border-[#EDE5FF] items-center justify-center hover:bg-[#F9F7FF]"
                >
                  <Heart
                    className={`w-5 h-5 ${
                      isFavorite ? "fill-[#4B20DF] text-[#4B20DF]" : "text-[#77718F]"
                    }`}
                  />
                </button>
              </div>

              <div className="flex flex-wrap items-baseline gap-3">
                <span className="text-2xl sm:text-3xl font-extrabold text-[#4B20DF] tabular-nums">
                  {formatRupiah(item.price)}
                </span>
                {item.originalPrice && (
                  <span className="text-sm text-[#77718F] line-through tabular-nums">
                    {formatRupiah(item.originalPrice)}
                  </span>
                )}
                {item.discountPercent && (
                  <span className="text-xs font-bold text-[#D99200] bg-[#FFF6DA] px-2 py-0.5 rounded-md tabular-nums">
                    {item.discountPercent}% OFF
                  </span>
                )}
              </div>

              <div className="flex items-center flex-wrap gap-3 text-xs sm:text-sm text-[#77718F] tabular-nums pt-1">
                <span className="inline-flex items-center gap-1 font-bold text-[#25232D]">
                  <Star className="w-4 h-4 fill-[#FFB500] text-[#FFB500]" />
                  {item.rating.toFixed(1)}
                </span>
                <span aria-hidden="true">·</span>
                <span>{totalReviews} Reviews</span>
                <span aria-hidden="true">·</span>
                <span>{item.soldDisplay} Sold</span>
                <span aria-hidden="true">·</span>
                <span>{item.stock} Available</span>
              </div>

              {/* Quantity & Desktop Actions */}
              <div className="pt-3 border-t border-[#EDE5FF] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-[#25232D]">Quantity</span>
                  <div className="inline-flex items-center border border-[#EDE5FF] rounded-xl overflow-hidden bg-[#F9F7FF]">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-10 h-10 font-bold text-[#25232D] hover:bg-[#EDE5FF] transition-colors"
                    >
                      -
                    </button>
                    <span className="w-10 text-center text-sm font-bold tabular-nums">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.min(item.stock || 99, q + 1))}
                      aria-label="Increase quantity"
                      className="w-10 h-10 font-bold text-[#25232D] hover:bg-[#EDE5FF] transition-colors"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="hidden lg:grid grid-cols-12 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setShowChat(true)}
                    className="col-span-3 h-12 rounded-xl border border-[#EDE5FF] hover:border-[#4B20DF] text-[#301078] font-bold text-xs inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageCircle className="w-4 h-4" />
                    <span>Chat Seller</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onAddToCart(item, qty)}
                    className="col-span-4 h-12 rounded-xl bg-[#EDE5FF] hover:bg-[#DFD2FF] text-[#4B20DF] font-bold text-sm inline-flex items-center justify-center gap-2 transition-colors"
                  >
                    <ShoppingBag className="w-4 h-4" />
                    <span>Add to Cart</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => onBuyNow(item, qty)}
                    className="col-span-5 h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm inline-flex items-center justify-center shadow-md shadow-[#4B20DF]/20 transition-colors"
                  >
                    Buy Now
                  </button>
                </div>
              </div>
            </div>

            {/* Seller Card */}
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 flex items-center justify-between gap-4">
              <div className="flex items-center gap-3.5 min-w-0">
                <div
                  className="w-12 h-12 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0"
                  style={{ backgroundColor: store?.accentColor ?? "#4B20DF" }}
                >
                  {store?.initials ?? item.sellerName.slice(0, 2).toUpperCase()}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <h2 className="font-bold text-sm text-[#25232D] truncate">
                      {item.sellerName}
                    </h2>
                    {item.sellerVerified && (
                      <CheckCircle2 className="w-4 h-4 text-[#4B20DF] shrink-0" />
                    )}
                  </div>
                  <p className="text-xs text-[#77718F] mt-0.5">
                    Verified PIB Member · {store?.campusLocation ?? "PIB Campus"}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onVisitStore(item.storeId)}
                className="min-h-[40px] px-4 rounded-xl border border-[#4B20DF] text-[#4B20DF] hover:bg-[#4B20DF] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 transition-colors"
              >
                <Store className="w-3.5 h-3.5" />
                <span>Visit Store</span>
              </button>
            </div>

            {/* Description & Specifications */}
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-5">
              <div>
                <h2 className="text-base font-bold text-[#25232D]">Description</h2>
                <p className="mt-2 text-sm text-[#25232D]/85 leading-relaxed">
                  {item.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#EDE5FF]">
                <h2 className="text-base font-bold text-[#25232D] mb-3">Specifications</h2>
                <dl className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {item.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="p-3 rounded-xl bg-[#F9F7FF] border border-[#EDE5FF]"
                    >
                      <dt className="text-[11px] font-medium text-[#77718F]">{spec.label}</dt>
                      <dd className="text-xs font-bold text-[#25232D] mt-0.5">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>

            {/* Customer Reviews */}
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-5 sm:p-6 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-base font-bold text-[#25232D]">
                    Customer Reviews ({totalReviews})
                  </h2>
                  <p className="text-xs text-[#77718F]">
                    Verified feedback from PIB College buyers
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => setShowReviewForm((v) => !v)}
                  className="min-h-[38px] px-3.5 rounded-xl bg-[#EDE5FF] text-[#4B20DF] text-xs font-bold hover:bg-[#4B20DF] hover:text-white transition-colors"
                >
                  {showReviewForm ? "Cancel" : "Write Review"}
                </button>
              </div>

              {showReviewForm && (
                <form
                  onSubmit={handleReviewSubmit}
                  className="p-4 rounded-2xl bg-[#F9F7FF] border border-[#EDE5FF] space-y-3"
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-semibold text-[#25232D]">Rating:</span>
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setReviewRating(star)}
                        aria-label={`Rate ${star} stars`}
                        className="p-1"
                      >
                        <Star
                          className={`w-5 h-5 ${
                            star <= reviewRating
                              ? "fill-[#FFB500] text-[#FFB500]"
                              : "text-[#77718F]/40"
                          }`}
                        />
                      </button>
                    ))}
                  </div>
                  <textarea
                    rows={2}
                    value={reviewComment}
                    onChange={(e) => setReviewComment(e.target.value)}
                    placeholder="Share your campus experience with this item..."
                    className="w-full p-3 rounded-xl border border-[#EDE5FF] bg-white text-sm outline-none focus:border-[#4B20DF]"
                    required
                  />
                  <button
                    type="submit"
                    className="min-h-[40px] px-4 rounded-xl bg-[#4B20DF] text-white text-xs font-bold"
                  >
                    Submit Review
                  </button>
                </form>
              )}

              <div className="divide-y divide-[#EDE5FF]">
                {reviews.length === 0 ? (
                  <p className="text-xs text-[#77718F] py-3">
                    No written reviews yet. Be the first PIB community member to review!
                  </p>
                ) : (
                  reviews.map((rev) => (
                    <div key={rev.id} className="py-3.5 first:pt-1 last:pb-1">
                      <div className="flex items-center justify-between gap-2">
                        <div className="text-xs font-bold text-[#25232D]">
                          {rev.authorName}{" "}
                          <span className="font-normal text-[#77718F]">
                            · {rev.authorRole}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#77718F]">{rev.createdAt}</span>
                      </div>
                      <div className="flex items-center gap-0.5 my-1">
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="w-3.5 h-3.5 fill-[#FFB500] text-[#FFB500]"
                          />
                        ))}
                      </div>
                      <p className="text-xs sm:text-sm text-[#25232D]/85 leading-relaxed">
                        {rev.comment}
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Sticky Bottom Action Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EDE5FF] px-4 py-3">
        <div className="max-w-lg mx-auto flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowChat(true)}
            aria-label="Chat Seller"
            className="min-h-[46px] px-3.5 rounded-xl border border-[#EDE5FF] text-[#301078] font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat Seller</span>
          </button>
          <button
            type="button"
            onClick={() => onAddToCart(item, qty)}
            className="min-h-[46px] px-4 rounded-xl bg-[#EDE5FF] text-[#4B20DF] font-bold text-xs inline-flex items-center justify-center gap-1.5 shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
          </button>
          <button
            type="button"
            onClick={() => onBuyNow(item, qty)}
            className="flex-1 min-h-[46px] rounded-xl bg-[#4B20DF] text-white font-bold text-sm shadow-md shadow-[#4B20DF]/20"
          >
            Buy Now
          </button>
        </div>
      </div>

      {/* Chat Seller Drawer */}
      {showChat && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-end sm:items-center justify-center p-0 sm:p-4"
          onClick={() => setShowChat(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-t-3xl sm:rounded-3xl border border-[#EDE5FF] shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 bg-[#301078] text-white flex items-center justify-between">
              <div>
                <h3 className="font-bold text-sm">Chat with {item.sellerName}</h3>
                <p className="text-[11px] text-white/75">
                  Verified PIB Member · Usually replies in minutes
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowChat(false)}
                aria-label="Close chat"
                className="p-1.5 rounded-full hover:bg-white/15"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="flex-1 p-4 space-y-3 overflow-y-auto bg-[#F9F7FF] min-h-[240px]">
              <div className="p-3 rounded-2xl bg-white border border-[#EDE5FF] text-xs text-[#77718F]">
                Asking about: <strong className="text-[#25232D]">{item.name}</strong> ({formatRupiah(item.price)})
              </div>
              {chatMessages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex ${msg.sender === "buyer" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === "buyer"
                        ? "bg-[#4B20DF] text-white rounded-br-xs"
                        : "bg-white border border-[#EDE5FF] text-[#25232D] rounded-bl-xs"
                    }`}
                  >
                    <p>{msg.text}</p>
                    <span
                      className={`block text-[10px] mt-1 ${
                        msg.sender === "buyer" ? "text-white/70" : "text-[#77718F]"
                      }`}
                    >
                      {msg.timestamp}
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <form
              onSubmit={handleChatSend}
              className="p-3 bg-white border-t border-[#EDE5FF] flex items-center gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask about stock, pickup location, or custom notes..."
                className="flex-1 h-10 px-3.5 rounded-xl bg-[#F9F7FF] border border-[#EDE5FF] text-xs outline-none focus:border-[#4B20DF]"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="min-h-[40px] min-w-[40px] rounded-xl bg-[#4B20DF] text-white flex items-center justify-center"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
