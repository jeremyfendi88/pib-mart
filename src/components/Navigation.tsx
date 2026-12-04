import React from "react";
import {
  Bell,
  Clock,
  Compass,
  Home,
  Plus,
  ShoppingBag,
  User,
  Briefcase,
  PackagePlus,
  StoreIcon,
  X,
} from "lucide-react";
import type { PageRoute, UserProfile } from "../types/marketplace";
import { PIBLogo } from "./PIBLogo";

interface TopNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  cartCount: number;
  unreadCount: number;
  user: UserProfile | null;
  onOpenNotifications: () => void;
  onOpenAddSheet: () => void;
}

export const DesktopTopNav: React.FC<TopNavProps> = ({
  currentRoute,
  onNavigate,
  cartCount,
  unreadCount,
  user,
  onOpenNotifications,
  onOpenAddSheet,
}) => {
  const navItems: { label: string; route: PageRoute }[] = [
    { label: "Home", route: "home" },
    { label: "Discover", route: "discover" },
    { label: "Activity & History", route: "order-tracking" },
    { label: "Profile", route: "profile" },
  ];

  return (
    <header className="hidden lg:block sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#EDE5FF]">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between gap-8">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className="whitespace-nowrap shrink-0 text-left"
        >
          <PIBLogo size="md" />
        </button>

        <nav className="flex items-center gap-7" aria-label="Primary navigation">
          {navItems.map((nav) => {
            const active =
              currentRoute === nav.route ||
              (nav.route === "order-tracking" &&
                currentRoute === "order-confirmation") ||
              (nav.route === "profile" &&
                (currentRoute === "my-store" ||
                  currentRoute === "seller-dashboard"));
            return (
              <button
                key={nav.route}
                type="button"
                onClick={() => onNavigate(nav.route)}
                className={`text-sm font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors ${
                  active
                    ? "text-[#4B20DF] border-[#4B20DF]"
                    : "text-[#77718F] border-transparent hover:text-[#25232D]"
                }`}
              >
                {nav.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={onOpenAddSheet}
            className="min-h-[40px] px-3.5 rounded-xl bg-[#EDE5FF] text-[#4B20DF] hover:bg-[#4B20DF] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0"
          >
            <Plus className="w-4 h-4" />
            <span>Sell / List</span>
          </button>

          <button
            type="button"
            onClick={onOpenNotifications}
            aria-label="Notifications"
            className="relative min-h-[40px] min-w-[40px] rounded-xl border border-[#EDE5FF] flex items-center justify-center text-[#25232D] hover:bg-[#F9F7FF] transition-colors"
          >
            <Bell className="w-4 h-4" />
            {unreadCount > 0 && (
              <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 rounded-full bg-[#FFB500] text-[#25232D] text-[10px] font-bold flex items-center justify-center tabular-nums">
                {unreadCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate("cart")}
            className="relative min-h-[40px] px-3.5 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-xs font-bold inline-flex items-center gap-2 transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4" />
            <span>Cart</span>
            {cartCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-md bg-[#FFB500] text-[#25232D] text-[11px] font-extrabold tabular-nums">
                {cartCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={() => onNavigate("profile")}
            aria-label="Account profile"
            className="w-10 h-10 rounded-full bg-[#301078] text-white text-xs font-bold flex items-center justify-center shrink-0 hover:ring-2 hover:ring-[#FFB500] transition-all"
          >
            {user?.avatarInitials ?? "PM"}
          </button>
        </div>
      </div>
    </header>
  );
};

interface BottomNavProps {
  currentRoute: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onOpenAddSheet: () => void;
}

export const MobileBottomNav: React.FC<BottomNavProps> = ({
  currentRoute,
  onNavigate,
  onOpenAddSheet,
}) => {
  const isHome = currentRoute === "home";
  const isDiscover = currentRoute === "discover";
  const isActivity =
    currentRoute === "order-tracking" || currentRoute === "order-confirmation";
  const isProfile =
    currentRoute === "profile" ||
    currentRoute === "my-store" ||
    currentRoute === "seller-dashboard";

  return (
    <nav
      aria-label="Mobile bottom navigation"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#EDE5FF] shadow-[0_-4px_20px_rgba(48,16,120,0.06)]"
    >
      <div className="max-w-lg mx-auto grid grid-cols-5 items-center h-16 px-2">
        <button
          type="button"
          onClick={() => onNavigate("home")}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
            isHome ? "text-[#4B20DF]" : "text-[#77718F]"
          }`}
        >
          <Home className={`w-5 h-5 ${isHome ? "stroke-[2.5]" : "stroke-[1.9]"}`} />
          <span className="text-[11px] font-semibold">Home</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("discover")}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
            isDiscover ? "text-[#4B20DF]" : "text-[#77718F]"
          }`}
        >
          <Compass className={`w-5 h-5 ${isDiscover ? "stroke-[2.5]" : "stroke-[1.9]"}`} />
          <span className="text-[11px] font-semibold">Discover</span>
        </button>

        <div className="flex items-center justify-center -mt-5">
          <button
            type="button"
            onClick={onOpenAddSheet}
            aria-label="Add product, service, or create store"
            className="w-13 h-13 rounded-full bg-gradient-to-br from-[#4B20DF] to-[#301078] text-white shadow-lg shadow-[#4B20DF]/35 flex items-center justify-center border-4 border-[#F9F7FF] active:scale-95 transition-transform"
          >
            <Plus className="w-6 h-6 stroke-[2.6]" />
          </button>
        </div>

        <button
          type="button"
          onClick={() => onNavigate("order-tracking")}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
            isActivity ? "text-[#4B20DF]" : "text-[#77718F]"
          }`}
        >
          <Clock className={`w-5 h-5 ${isActivity ? "stroke-[2.5]" : "stroke-[1.9]"}`} />
          <span className="text-[11px] font-semibold">Activity</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate("profile")}
          className={`min-h-[44px] flex flex-col items-center justify-center gap-0.5 transition-colors ${
            isProfile ? "text-[#4B20DF]" : "text-[#77718F]"
          }`}
        >
          <User className={`w-5 h-5 ${isProfile ? "stroke-[2.5]" : "stroke-[1.9]"}`} />
          <span className="text-[11px] font-semibold">Profile</span>
        </button>
      </div>
    </nav>
  );
};

interface AddActionSheetProps {
  open: boolean;
  hasStore: boolean;
  onClose: () => void;
  onSelectAction: (action: "add-product" | "add-service" | "create-store") => void;
}

export const AddActionSheet: React.FC<AddActionSheetProps> = ({
  open,
  hasStore,
  onClose,
  onSelectAction,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-end lg:items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full max-w-md bg-white rounded-t-3xl lg:rounded-3xl p-6 shadow-2xl border border-[#EDE5FF]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="w-10 h-1.5 bg-[#EDE5FF] rounded-full mx-auto mb-4 lg:hidden" />
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-lg font-bold text-[#25232D]">Start Selling on PIBMarket</h2>
            <p className="text-xs text-[#77718F] mt-0.5">
              Choose what you want to launch for the PIB community
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="min-h-[40px] min-w-[40px] rounded-full hover:bg-[#F9F7FF] flex items-center justify-center text-[#77718F]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          <button
            type="button"
            onClick={() => onSelectAction("add-product")}
            className="w-full p-4 rounded-2xl border border-[#EDE5FF] hover:border-[#4B20DF] bg-[#F9F7FF]/60 hover:bg-[#EDE5FF]/40 flex items-center gap-4 text-left transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-[#4B20DF] text-white flex items-center justify-center shrink-0">
              <PackagePlus className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#25232D]">Add Product</div>
              <div className="text-xs text-[#77718F] mt-0.5">
                List food, snacks, merch, stationery, or crafts
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectAction("add-service")}
            className="w-full p-4 rounded-2xl border border-[#EDE5FF] hover:border-[#4B20DF] bg-[#F9F7FF]/60 hover:bg-[#EDE5FF]/40 flex items-center gap-4 text-left transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-[#301078] text-[#FFB500] flex items-center justify-center shrink-0">
              <Briefcase className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#25232D]">Add Service</div>
              <div className="text-xs text-[#77718F] mt-0.5">
                Offer graphic design, branding, photo/video, or tutoring
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => onSelectAction("create-store")}
            className="w-full p-4 rounded-2xl border border-[#EDE5FF] hover:border-[#4B20DF] bg-[#F9F7FF]/60 hover:bg-[#EDE5FF]/40 flex items-center gap-4 text-left transition-colors"
          >
            <div className="w-12 h-12 rounded-xl bg-[#FFB500] text-[#25232D] flex items-center justify-center shrink-0">
              <StoreIcon className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm text-[#25232D]">
                {hasStore ? "Manage My Store" : "Create Store"}
              </div>
              <div className="text-xs text-[#77718F] mt-0.5">
                {hasStore
                  ? "Update store branding, inventory, and sales dashboard"
                  : "Set up your official PIB student or faculty storefront"}
              </div>
            </div>
          </button>
        </div>
      </div>
    </div>
  );
};
