import React, { useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Heart,
  Pause,
  Play,
  ShoppingBag,
  Volume2,
  VolumeX,
} from "lucide-react";
import type { MarketplaceItem, StoreProfile } from "../types/marketplace";
import { formatRupiah } from "../utils/format";

interface PromoReel {
  id: string;
  itemId: string;
  handle: string;
  caption: string;
  hashtags: string;
  badge: string;
  likesBase: number;
  videoSrc: string;
  posterSrc: string;
}

const PROMO_REELS: PromoReel[] = [
  {
    id: "reel-brownies",
    itemId: "prod-brownies-box",
    handle: "@sweetbites.pib",
    caption:
      "Freshly baked fudgy brownies setiap pagi di PIB Culinary Lab! Diskon 22% khusus warga kampus.",
    hashtags: "#SweetBites #PIBCampus #BrowniesHomemade",
    badge: "22% OFF",
    likesBase: 482,
    videoSrc: "/assets/videos/tiktok_brownies.mp4",
    posterSrc: "/src/assets/images/product_brownies_box_1796371953726.jpg",
  },
  {
    id: "reel-tote",
    itemId: "prod-pib-tote",
    handle: "@balicraft.pib",
    caption:
      "Tote bag kanvas 14oz muat laptop 15 inci + buku kuliah. Jahitan rapi dengan bordir khas PIB.",
    hashtags: "#BaliCraft #PIBMerch #CampusStyle",
    badge: "Best Seller",
    likesBase: 319,
    videoSrc: "/assets/videos/tiktok_tote.mp4",
    posterSrc: "/src/assets/images/product_pib_tote_bag_1796371954211.jpg",
  },
  {
    id: "reel-coffee",
    itemId: "prod-iced-coffee",
    handle: "@sweetbites.pib",
    caption:
      "Iced Coffee Signature dengan gula aren organik Bali. Pas banget buat nemenin kelas pagi!",
    hashtags: "#CoffeePIB #KampusVibes #SweetBites",
    badge: "Fresh Brew",
    likesBase: 274,
    videoSrc: "/assets/videos/tiktok_coffee.mp4",
    posterSrc: "/src/assets/images/product_iced_coffee_1796371953459.jpg",
  },
  {
    id: "reel-design",
    itemId: "serv-graphic-design",
    handle: "@pixelstudio.pib",
    caption:
      "Butuh poster acara kampus, feed Instagram, atau pitch deck? Pengerjaan cepat 24 jam oleh tim Pixel Studio.",
    hashtags: "#PixelStudio #DesignPIB #StudentCreative",
    badge: "Fast Service",
    likesBase: 196,
    videoSrc: "/assets/videos/tiktok_design.mp4",
    posterSrc: "/src/assets/images/product_design_studio_1796371955512.jpg",
  },
  {
    id: "reel-stationery",
    itemId: "prod-stationery-set",
    handle: "@thestudyhub.pib",
    caption:
      "Paket alat tulis estetik: notebook hardcover 120gsm, pulpen gel matte, dan penggaris kuningan.",
    hashtags: "#StudyHub #PIBLibrary #Stationery",
    badge: "24% OFF",
    likesBase: 241,
    videoSrc: "/assets/videos/tiktok_stationery.mp4",
    posterSrc: "/src/assets/images/product_campus_stationery_1796371955058.jpg",
  },
];

interface TikTokForYouFeedProps {
  listings: MarketplaceItem[];
  stores: StoreProfile[];
  favorites: string[];
  onSelectProduct: (item: MarketplaceItem) => void;
  onSelectStore: (storeId: string) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
}

export const TikTokForYouFeed: React.FC<TikTokForYouFeedProps> = ({
  listings,
  stores,
  favorites,
  onSelectProduct,
  onSelectStore,
  onToggleFavorite,
  onAddToCart,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const videoRefs = useRef<Record<string, HTMLVideoElement | null>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [isMuted, setIsMuted] = useState(true);
  const [pausedMap, setPausedMap] = useState<Record<string, boolean>>({});
  const [progressMap, setProgressMap] = useState<Record<string, number>>({});

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const slides = Array.from(
      container.querySelectorAll<HTMLElement>("[data-reel-index]")
    );

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const idxStr = entry.target.getAttribute("data-reel-index");
          if (!idxStr) return;
          const idx = Number(idxStr);
          const reel = PROMO_REELS[idx];
          if (!reel) return;
          const videoEl = videoRefs.current[reel.id];

          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActiveIndex(idx);
            if (videoEl && !pausedMap[reel.id]) {
              videoEl.play().catch(() => {
                // Autoplay blocked by browser policy; user can tap to play
              });
            }
          } else if (videoEl) {
            videoEl.pause();
          }
        });
      },
      { root: container, threshold: [0.6] }
    );

    slides.forEach((slide) => observer.observe(slide));
    return () => observer.disconnect();
  }, [pausedMap]);

  useEffect(() => {
    Object.values(videoRefs.current).forEach((v) => {
      if (v) v.muted = isMuted;
    });
  }, [isMuted]);

  const scrollToSlide = (nextIdx: number) => {
    const clamped = Math.max(0, Math.min(PROMO_REELS.length - 1, nextIdx));
    const container = containerRef.current;
    if (!container) return;
    const target = container.querySelector<HTMLElement>(
      `[data-reel-index="${clamped}"]`
    );
    target?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const togglePlayPause = (reelId: string) => {
    const videoEl = videoRefs.current[reelId];
    if (!videoEl) return;
    if (videoEl.paused) {
      setPausedMap((prev) => ({ ...prev, [reelId]: false }));
      videoEl.play().catch(() => {});
    } else {
      setPausedMap((prev) => ({ ...prev, [reelId]: true }));
      videoEl.pause();
    }
  };

  return (
    <div className="relative flex items-center justify-center">
      {/* Centered 9:16 TikTok Feed Stage */}
      <div className="relative w-full max-w-[420px] mx-auto">
        <div
          ref={containerRef}
          className="h-[calc(100dvh-16rem)] min-h-[500px] max-h-[760px] w-full overflow-y-auto snap-y snap-mandatory no-scrollbar rounded-3xl bg-[#12092B] shadow-xl border border-[#301078]/30"
        >
          {PROMO_REELS.map((reel, idx) => {
            const item = listings.find((l) => l.id === reel.itemId);
            const store = item
              ? stores.find((s) => s.id === item.storeId)
              : undefined;
            const isFav = item ? favorites.includes(item.id) : false;
            const isPaused = Boolean(pausedMap[reel.id]);
            const progress = progressMap[reel.id] ?? 0;

            return (
              <div
                key={reel.id}
                data-reel-index={idx}
                className="relative h-full w-full snap-start snap-always overflow-hidden bg-[#12092B] select-none"
              >
                {/* Portrait Video */}
                <video
                  ref={(el) => {
                    videoRefs.current[reel.id] = el;
                  }}
                  src={reel.videoSrc}
                  poster={reel.posterSrc}
                  muted={isMuted}
                  loop
                  playsInline
                  autoPlay={idx === 0}
                  preload="metadata"
                  onClick={() => togglePlayPause(reel.id)}
                  onTimeUpdate={(e) => {
                    const el = e.currentTarget;
                    if (el.duration > 0) {
                      setProgressMap((prev) => ({
                        ...prev,
                        [reel.id]: (el.currentTime / el.duration) * 100,
                      }));
                    }
                  }}
                  className="w-full h-full object-cover cursor-pointer"
                />

                {/* Top Subtle Gradient + Slide Counter + Mute Toggle */}
                <div className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-black/55 to-transparent" />
                <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between gap-2 z-10">
                  <span className="px-2.5 py-1 rounded-full bg-black/45 backdrop-blur-xs text-white text-[11px] font-bold">
                    For You · {idx + 1}/{PROMO_REELS.length}
                  </span>

                  <button
                    type="button"
                    onClick={() => setIsMuted((m) => !m)}
                    aria-label={isMuted ? "Unmute video" : "Mute video"}
                    className="w-9 h-9 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xs text-white flex items-center justify-center transition-colors"
                  >
                    {isMuted ? (
                      <VolumeX className="w-4 h-4" />
                    ) : (
                      <Volume2 className="w-4 h-4" />
                    )}
                  </button>
                </div>

                {/* Center Play/Pause Tap Feedback */}
                {isPaused && (
                  <button
                    type="button"
                    onClick={() => togglePlayPause(reel.id)}
                    aria-label="Play video"
                    className="absolute inset-0 m-auto w-16 h-16 rounded-full bg-black/50 backdrop-blur-xs text-white flex items-center justify-center z-10"
                  >
                    <Play className="w-7 h-7 fill-white ml-0.5" />
                  </button>
                )}

                {/* Bottom Gradient */}
                <div className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/90 via-black/55 to-transparent" />

                {/* Right-side TikTok Action Rail */}
                <div className="absolute right-3 bottom-24 flex flex-col items-center gap-4 z-10">
                  {store && (
                    <button
                      type="button"
                      onClick={() => onSelectStore(store.id)}
                      aria-label={`Visit ${store.name}`}
                      className="relative w-11 h-11 rounded-full border-2 border-white text-white font-extrabold text-xs flex items-center justify-center shadow-md"
                      style={{ backgroundColor: store.accentColor }}
                    >
                      {store.initials}
                      <span className="absolute -bottom-1.5 w-4 h-4 rounded-full bg-[#FFB500] text-[#25232D] text-[10px] font-black flex items-center justify-center">
                        +
                      </span>
                    </button>
                  )}

                  {item && (
                    <button
                      type="button"
                      onClick={() => onToggleFavorite(item.id)}
                      aria-label={isFav ? "Unlike promo" : "Like promo"}
                      className="flex flex-col items-center gap-1 text-white"
                    >
                      <span className="w-11 h-11 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center active:scale-90 transition-transform">
                        <Heart
                          className={`w-6 h-6 ${
                            isFav
                              ? "fill-[#FFB500] text-[#FFB500]"
                              : "text-white"
                          }`}
                        />
                      </span>
                      <span className="text-[11px] font-bold tabular-nums drop-shadow">
                        {reel.likesBase + (isFav ? 1 : 0)}
                      </span>
                    </button>
                  )}

                  {item && (
                    <button
                      type="button"
                      onClick={() => onAddToCart(item)}
                      aria-label={`Add ${item.name} to cart`}
                      className="flex flex-col items-center gap-1 text-white"
                    >
                      <span className="w-11 h-11 rounded-full bg-[#4B20DF] hover:bg-[#301078] shadow-md flex items-center justify-center active:scale-90 transition-all">
                        <ShoppingBag className="w-5 h-5" />
                      </span>
                      <span className="text-[11px] font-bold drop-shadow">
                        Cart
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    onClick={() => togglePlayPause(reel.id)}
                    aria-label={isPaused ? "Play" : "Pause"}
                    className="flex flex-col items-center gap-1 text-white"
                  >
                    <span className="w-10 h-10 rounded-full bg-black/40 backdrop-blur-xs flex items-center justify-center">
                      {isPaused ? (
                        <Play className="w-4 h-4 fill-white" />
                      ) : (
                        <Pause className="w-4 h-4 fill-white" />
                      )}
                    </span>
                  </button>
                </div>

                {/* Bottom-Left Caption & Linked Product Card */}
                <div className="absolute left-3.5 right-18 bottom-4 z-10 space-y-2.5 text-white">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => store && onSelectStore(store.id)}
                        className="font-extrabold text-sm hover:underline"
                      >
                        {reel.handle}
                      </button>
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#FFB500]" />
                      <span className="px-2 py-0.5 rounded-md bg-[#FFB500] text-[#25232D] text-[10px] font-extrabold">
                        {reel.badge}
                      </span>
                    </div>
                    <p className="text-xs text-white/95 leading-snug mt-1 line-clamp-2">
                      {reel.caption}
                    </p>
                    <p className="text-[11px] text-[#FFB500] font-semibold mt-0.5 truncate">
                      {reel.hashtags}
                    </p>
                  </div>

                  {item && (
                    <div className="bg-white/95 backdrop-blur-md rounded-2xl p-2.5 flex items-center justify-between gap-2.5 shadow-lg">
                      <div className="flex items-center gap-2.5 min-w-0">
                        <img
                          src={reel.posterSrc}
                          alt={item.name}
                          className="w-11 h-11 rounded-xl object-cover shrink-0 border border-[#EDE5FF]"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#25232D] truncate">
                            {item.name}
                          </div>
                          <div className="text-xs font-extrabold text-[#4B20DF] tabular-nums">
                            {formatRupiah(item.price)}
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => onSelectProduct(item)}
                        className="min-h-[34px] px-3 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-xs font-bold shrink-0 transition-colors"
                      >
                        Beli
                      </button>
                    </div>
                  )}
                </div>

                {/* Bottom Thin Playback Progress Bar */}
                <div className="absolute inset-x-0 bottom-0 h-1 bg-white/20 z-20">
                  <div
                    className="h-full bg-[#FFB500] transition-[width] duration-150"
                    style={{ width: `${progress}%` }}
                  />
                </div>
              </div>
            );
          })}
        </div>

        {/* Desktop Up / Down Navigation Controls */}
        <div className="hidden md:flex flex-col gap-2.5 absolute -right-14 top-1/2 -translate-y-1/2">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            disabled={activeIndex === 0}
            aria-label="Previous video"
            className="w-10 h-10 rounded-full bg-white border border-[#EDE5FF] shadow-sm flex items-center justify-center text-[#25232D] hover:bg-[#EDE5FF] disabled:opacity-35 transition-colors"
          >
            <ChevronUp className="w-5 h-5" />
          </button>
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            disabled={activeIndex === PROMO_REELS.length - 1}
            aria-label="Next video"
            className="w-10 h-10 rounded-full bg-white border border-[#EDE5FF] shadow-sm flex items-center justify-center text-[#25232D] hover:bg-[#EDE5FF] disabled:opacity-35 transition-colors"
          >
            <ChevronDown className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};
