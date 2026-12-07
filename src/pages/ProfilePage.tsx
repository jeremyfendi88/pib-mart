import React, { useState } from "react";
import {
  ChevronRight,
  Heart,
  HelpCircle,
  LogOut,
  Mail,
  Package,
  Phone,
  Settings,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  X,
} from "lucide-react";
import type {
  MarketplaceItem,
  MarketplaceOrder,
  PageRoute,
  StoreProfile,
  UserProfile,
} from "../types/marketplace";
import { PIBLogo } from "../components/PIBLogo";
import { ProductCard } from "../components/ProductCard";

interface ProfilePageProps {
  user: UserProfile | null;
  orders: MarketplaceOrder[];
  favorites: string[];
  listings: MarketplaceItem[];
  userStore: StoreProfile | null;
  onNavigate: (route: PageRoute) => void;
  onSelectOrder: (orderId: string) => void;
  onSelectProduct: (item: MarketplaceItem) => void;
  onToggleFavorite: (itemId: string) => void;
  onAddToCart: (item: MarketplaceItem) => void;
  onUpdateProfile: (updates: Partial<UserProfile>) => void;
  onLogout: () => void;
  onOpenAdvisor: () => void;
}

type ProfileSubView = "menu" | "orders" | "saved" | "settings" | "help";

export const ProfilePage: React.FC<ProfilePageProps> = ({
  user,
  orders,
  favorites,
  listings,
  userStore,
  onNavigate,
  onSelectOrder,
  onSelectProduct,
  onToggleFavorite,
  onAddToCart,
  onUpdateProfile,
  onLogout,
  onOpenAdvisor,
}) => {
  const [subView, setSubView] = useState<ProfileSubView>("menu");
  const [editName, setEditName] = useState(user?.fullName ?? "");
  const [editPhone, setEditPhone] = useState(user?.phone ?? "");
  const [editAddress, setEditAddress] = useState(user?.campusAddress ?? "");
  const [savedFeedback, setSavedFeedback] = useState(false);

  const savedListings = listings.filter((l) => favorites.includes(l.id));
  const myProductsCount = userStore
    ? listings.filter((l) => l.storeId === userStore.id).length
    : 0;

  const handleSaveSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateProfile({
      fullName: editName,
      phone: editPhone,
      campusAddress: editAddress,
    });
    setSavedFeedback(true);
    setTimeout(() => setSavedFeedback(false), 2000);
  };

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-6">
        {/* Profile Header Card */}
        <section className="bg-gradient-to-br from-[#301078] via-[#4B20DF] to-[#5B32EE] text-white rounded-3xl p-6 shadow-md">
          <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-white/15">
            <PIBLogo size="sm" light />
            <span className="text-[11px] font-semibold text-white/80 tracking-wide">
              Campus Member Profile
            </span>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#FFB500] text-[#25232D] font-extrabold text-xl flex items-center justify-center shrink-0 shadow-sm">
                {user?.avatarInitials ?? "PM"}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="text-xl font-extrabold">
                    {user?.fullName ?? "Campus Guest"}
                  </h1>
                  <span className="inline-flex items-center gap-1 text-xs font-bold text-[#FFB500]">
                    <ShieldCheck className="w-4 h-4" />
                    PIB Member · {user?.accountType ?? "Student"}
                  </span>
                </div>
                <p className="text-xs text-white/80 mt-0.5">
                  {user?.username ?? "@guest.pib"}
                  {user?.studentId ? ` · NIM ${user.studentId}` : !user ? " · NIM GUEST" : ""}
                </p>
              </div>
            </div>

            {user?.isGuest && (
              <button
                type="button"
                onClick={onLogout}
                className="min-h-[40px] px-4 rounded-xl bg-white text-[#301078] text-xs font-bold self-start sm:self-center"
              >
                Sign In / Register
              </button>
            )}
          </div>

          <div className="mt-5 pt-4 border-t border-white/15 grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-white/90">
            <div className="flex items-center gap-2">
              <Mail className="w-4 h-4 text-[#FFB500] shrink-0" />
              <span className="truncate">{user?.email ?? "guest@pib.ac.id"}</span>
            </div>
            <div className="flex items-center gap-2 tabular-nums">
              <Phone className="w-4 h-4 text-[#FFB500] shrink-0" />
              <span>{user?.phone ?? "+62 812-0000-1234"}</span>
            </div>
          </div>
        </section>

        {/* Featured My Store Card in Profile */}
        <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-center gap-3.5">
            <div
              className="w-12 h-12 rounded-2xl text-white font-extrabold text-sm flex items-center justify-center shrink-0"
              style={{ backgroundColor: userStore?.accentColor ?? "#4B20DF" }}
            >
              {userStore ? userStore.initials : <Store className="w-5 h-5" />}
            </div>
            <div>
              <div className="text-xs font-bold text-[#4B20DF]">My Store</div>
              <h2 className="font-bold text-base text-[#25232D]">
                {userStore ? userStore.name : "Launch Your Campus Store"}
              </h2>
              <p className="text-xs text-[#77718F] tabular-nums">
                {userStore
                  ? `${myProductsCount} listing(s) · ${userStore.campusLocation}`
                  : "Sell snacks, merch, stationery, or student services on PIBMarket"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {userStore && (
              <button
                type="button"
                onClick={() => onNavigate("seller-dashboard")}
                className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#DFD2FF] text-[#4B20DF] text-xs font-bold transition-colors"
              >
                Seller Dashboard
              </button>
            )}
            <button
              type="button"
              onClick={() => onNavigate("my-store")}
              className="min-h-[40px] px-4 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-xs font-bold transition-colors"
            >
              {userStore ? "Manage My Store" : "Create Store"}
            </button>
          </div>
        </section>

        {/* Subview Breadcrumb */}
        {subView !== "menu" && (
          <button
            type="button"
            onClick={() => setSubView("menu")}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#4B20DF] hover:underline"
          >
            <X className="w-4 h-4" />
            <span>Back to Profile Menu</span>
          </button>
        )}

        {subView === "menu" && (
          <div className="bg-white rounded-3xl border border-[#EDE5FF] divide-y divide-[#EDE5FF] overflow-hidden">
            <button
              type="button"
              onClick={() => setSubView("orders")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F9F7FF] transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <Package className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#25232D]">My Orders</div>
                  <div className="text-xs text-[#77718F] tabular-nums">
                    {orders.length} order(s) · Track campus deliveries
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#77718F]" />
            </button>

            <button
              type="button"
              onClick={() => onNavigate("my-store")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F9F7FF] transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#25232D]">My Products</div>
                  <div className="text-xs text-[#77718F] tabular-nums">
                    {userStore ? `${myProductsCount} active listings` : "Create a store to list products"}
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#77718F]" />
            </button>

            <button
              type="button"
              onClick={() => setSubView("saved")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F9F7FF] transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <Heart className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#25232D]">Saved Items</div>
                  <div className="text-xs text-[#77718F] tabular-nums">
                    {savedListings.length} favorite product(s) & service(s)
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#77718F]" />
            </button>

            <button
              type="button"
              onClick={() => {
                setEditName(user?.fullName ?? "");
                setEditPhone(user?.phone ?? "");
                setEditAddress(user?.campusAddress ?? "");
                setSubView("settings");
              }}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F9F7FF] transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <Settings className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#25232D]">Settings</div>
                  <div className="text-xs text-[#77718F]">
                    Profile details & default campus delivery address
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#77718F]" />
            </button>

            <button
              type="button"
              onClick={() => setSubView("help")}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-[#F9F7FF] transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <HelpCircle className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-[#25232D]">Help & Support</div>
                  <div className="text-xs text-[#77718F]">
                    Campus buyer protection & Smart Advisor
                  </div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-[#77718F]" />
            </button>

            <button
              type="button"
              onClick={onLogout}
              className="w-full px-5 py-4 flex items-center justify-between hover:bg-red-50 transition-colors text-left"
            >
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-xl bg-red-50 text-red-600 flex items-center justify-center">
                  <LogOut className="w-5 h-5" />
                </div>
                <div>
                  <div className="font-bold text-sm text-red-600">Log Out</div>
                  <div className="text-xs text-[#77718F]">Switch account or return to login</div>
                </div>
              </div>
              <ChevronRight className="w-4 h-4 text-red-400" />
            </button>
          </div>
        )}

        {subView === "orders" && (
          <section className="space-y-3">
            <h2 className="text-lg font-bold text-[#25232D]">My Orders</h2>
            {orders.map((ord) => (
              <div
                key={ord.id}
                className="bg-white rounded-2xl border border-[#EDE5FF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <div className="text-xs font-bold text-[#4B20DF] tabular-nums">
                    {ord.id} · {ord.stage}
                  </div>
                  <div className="font-bold text-sm text-[#25232D] mt-0.5">
                    {ord.items.map((i) => `${i.name} (×${i.quantity})`).join(", ")}
                  </div>
                  <div className="text-xs text-[#77718F] mt-0.5 tabular-nums">
                    {ord.createdAt} · Rp{ord.total.toLocaleString("id-ID")}
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectOrder(ord.id)}
                  className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold transition-colors shrink-0"
                >
                  Track Order
                </button>
              </div>
            ))}
          </section>
        )}

        {subView === "saved" && (
          <section className="space-y-4">
            <h2 className="text-lg font-bold text-[#25232D]">Saved Items</h2>
            {savedListings.length === 0 ? (
              <div className="bg-white rounded-3xl border border-[#EDE5FF] p-8 text-center text-sm text-[#77718F]">
                You haven&apos;t saved any products or services yet. Tap the heart icon on any item!
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {savedListings.map((item) => (
                  <ProductCard
                    key={item.id}
                    item={item}
                    isFavorite={true}
                    onSelect={onSelectProduct}
                    onToggleFavorite={onToggleFavorite}
                    onAddToCart={onAddToCart}
                  />
                ))}
              </div>
            )}
          </section>
        )}

        {subView === "settings" && (
          <form
            onSubmit={handleSaveSettings}
            className="bg-white rounded-3xl border border-[#EDE5FF] p-6 space-y-4"
          >
            <h2 className="text-lg font-bold text-[#25232D]">Account & Address Settings</h2>
            <div>
              <label className="block text-xs font-semibold text-[#25232D] mb-1">Full Name</label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#25232D] mb-1">Phone Number</label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-[#25232D] mb-1">
                Default Campus Delivery Address
              </label>
              <textarea
                rows={3}
                value={editAddress}
                onChange={(e) => setEditAddress(e.target.value)}
                className="w-full p-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
              />
            </div>
            <div className="flex items-center gap-3">
              <button
                type="submit"
                className="min-h-[44px] px-6 rounded-xl bg-[#4B20DF] text-white text-sm font-bold"
              >
                Save Changes
              </button>
              {savedFeedback && (
                <span className="text-xs font-bold text-emerald-700">Profile updated!</span>
              )}
            </div>
          </form>
        )}

        {subView === "help" && (
          <div className="bg-white rounded-3xl border border-[#EDE5FF] p-6 space-y-4">
            <h2 className="text-lg font-bold text-[#25232D]">PIBMarket Campus Support</h2>
            <div className="space-y-3 text-sm text-[#25232D]/85">
              <div className="p-4 rounded-2xl bg-[#F9F7FF] border border-[#EDE5FF]">
                <div className="font-bold text-[#25232D]">How does campus delivery work?</div>
                <p className="text-xs text-[#77718F] mt-1">
                  Sellers hand off orders directly at PIB College lobby drop-points, library mezzanine, or dormitory gates with zero shipping fees.
                </p>
              </div>
              <div className="p-4 rounded-2xl bg-[#F9F7FF] border border-[#EDE5FF]">
                <div className="font-bold text-[#25232D]">Are payments real?</div>
                <p className="text-xs text-[#77718F] mt-1">
                  This prototype simulates QRIS, Bank Transfer, and COD checkout flows locally in your browser. No real payments are processed.
                </p>
              </div>
            </div>
            <button
              type="button"
              onClick={onOpenAdvisor}
              className="min-h-[44px] px-5 rounded-xl bg-[#4B20DF] text-white text-xs font-bold inline-flex items-center gap-2"
            >
              <Sparkles className="w-4 h-4 text-[#FFB500]" />
              <span>Ask PIBMarket Smart Advisor</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
