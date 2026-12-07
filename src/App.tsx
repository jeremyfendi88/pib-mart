import React, { useState } from "react";
import { Bell, CheckCircle2, X } from "lucide-react";
import { AuthScreen } from "./components/AuthScreen";
import {
  AddActionSheet,
  DesktopTopNav,
  MobileBottomNav,
} from "./components/Navigation";
import { AdvisorModal } from "./components/AdvisorModal";
import { useMarketplace } from "./hooks/useMarketplace";
import { CartPage } from "./pages/CartPage";
import { CheckoutPage } from "./pages/CheckoutPage";
import { DiscoverPage } from "./pages/DiscoverPage";
import { HomePage } from "./pages/HomePage";
import { MyStorePage } from "./pages/MyStorePage";
import { OrderConfirmationPage } from "./pages/OrderConfirmationPage";
import { OrderTrackingPage } from "./pages/OrderTrackingPage";
import { ProductDetailPage } from "./pages/ProductDetailPage";
import { ProfilePage } from "./pages/ProfilePage";
import { SellerDashboardPage } from "./pages/SellerDashboardPage";
import { StoreDetailPage } from "./pages/StoreDetailPage";
import type {
  DiscoverFilter,
  MarketplaceItem,
  PageRoute,
} from "./types/marketplace";

export default function App() {
  const mp = useMarketplace();

  const [route, setRoute] = useState<PageRoute>("home");
  const [previousRoute, setPreviousRoute] = useState<PageRoute>("home");
  const [discoverFilter, setDiscoverFilter] = useState<DiscoverFilter>("for-you");
  const [searchQuery, setSearchQuery] = useState("");

  const [selectedProductId, setSelectedProductId] = useState<string>("prod-brownies-box");
  const [selectedStoreId, setSelectedStoreId] = useState<string>("store-sweet-bites");
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null);
  const [buyNowDraft, setBuyNowDraft] = useState<{
    item: MarketplaceItem;
    quantity: number;
  } | null>(null);

  const [showAddSheet, setShowAddSheet] = useState(false);
  const [storeModalMode, setStoreModalMode] = useState<
    "none" | "add-product" | "add-service" | "create-store"
  >("none");
  const [showNotifications, setShowNotifications] = useState(false);
  const [advisorOpen, setAdvisorOpen] = useState(false);
  const [advisorMode, setAdvisorMode] = useState<"buyer" | "seller">("buyer");
  const [toastMsg, setToastMsg] = useState<string | null>(null);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    setTimeout(() => {
      setToastMsg((curr) => (curr === msg ? null : curr));
    }, 2400);
  };

  const navigateTo = (next: PageRoute) => {
    if (next !== route) {
      setPreviousRoute(route);
    }
    setRoute(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  if (!mp.hasCompletedOnboarding) {
    return (
      <AuthScreen
        onLogin={(email) => {
          mp.loginUser(email);
          setRoute("home");
        }}
        onSignUp={(payload) => {
          mp.signUpUser(payload);
          setRoute("home");
        }}
        onContinueAsGuest={() => {
          mp.continueAsGuest();
          setRoute("home");
        }}
      />
    );
  }

  const activeProduct =
    mp.listings.find((l) => l.id === selectedProductId) ?? mp.listings[0];
  const activeStore =
    mp.stores.find((s) => s.id === selectedStoreId) ?? mp.stores[0];

  const checkoutItems = buyNowDraft
    ? [buyNowDraft]
    : mp.cart
        .filter((c) => c.selected)
        .map((c) => ({
          item: mp.listings.find((l) => l.id === c.itemId),
          quantity: c.quantity,
        }))
        .filter(
          (entry): entry is { item: MarketplaceItem; quantity: number } =>
            Boolean(entry.item)
        );

  const handleAddToCart = (item: MarketplaceItem, qty = 1) => {
    mp.addToCart(item.id, qty);
    showToast(`Added ${item.name} to cart`);
  };

  const handleBuyNow = (item: MarketplaceItem, qty = 1) => {
    setBuyNowDraft({ item, quantity: qty });
    navigateTo("checkout");
  };

  const handleAddAction = (action: "add-product" | "add-service" | "create-store") => {
    setShowAddSheet(false);
    setStoreModalMode(action);
    navigateTo("my-store");
  };

  const latestConfirmedOrder =
    mp.orders.find((o) => o.id === selectedOrderId) ?? mp.orders[0];

  return (
    <div className="min-h-screen bg-[#F9F7FF] text-[#25232D]">
      <DesktopTopNav
        currentRoute={route}
        onNavigate={navigateTo}
        cartCount={mp.cartCount}
        unreadCount={mp.unreadCount}
        user={mp.user}
        onOpenNotifications={() => {
          setShowNotifications(true);
          mp.markNotificationsRead();
        }}
        onOpenAddSheet={() => setShowAddSheet(true)}
      />

      {route === "home" && (
        <HomePage
          user={mp.user}
          listings={mp.listings}
          stores={mp.stores}
          favorites={mp.favorites}
          cartCount={mp.cartCount}
          unreadCount={mp.unreadCount}
          searchQuery={searchQuery}
          onSearchChange={setSearchQuery}
          onSubmitSearch={() => {
            setDiscoverFilter("for-you");
            navigateTo("discover");
          }}
          onNavigate={navigateTo}
          onNavigateDiscover={(filter) => {
            setDiscoverFilter(filter);
            navigateTo("discover");
          }}
          onSelectProduct={(item) => {
            setSelectedProductId(item.id);
            navigateTo("product-detail");
          }}
          onSelectStore={(storeId) => {
            setSelectedStoreId(storeId);
            navigateTo("store-detail");
          }}
          onToggleFavorite={mp.toggleFavorite}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          onOpenNotifications={() => {
            setShowNotifications(true);
            mp.markNotificationsRead();
          }}
          onOpenAdvisor={() => {
            setAdvisorMode("buyer");
            setAdvisorOpen(true);
          }}
        />
      )}

      {route === "discover" && (
        <DiscoverPage
          listings={mp.listings}
          stores={mp.stores}
          favorites={mp.favorites}
          activeFilter={discoverFilter}
          searchQuery={searchQuery}
          onFilterChange={setDiscoverFilter}
          onSearchChange={setSearchQuery}
          onSelectProduct={(item) => {
            setSelectedProductId(item.id);
            navigateTo("product-detail");
          }}
          onSelectStore={(storeId) => {
            setSelectedStoreId(storeId);
            navigateTo("store-detail");
          }}
          onToggleFavorite={mp.toggleFavorite}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          onOpenAdvisor={() => {
            setAdvisorMode("buyer");
            setAdvisorOpen(true);
          }}
        />
      )}

      {route === "product-detail" && activeProduct && (
        <ProductDetailPage
          item={activeProduct}
          store={mp.stores.find((s) => s.id === activeProduct.storeId)}
          user={mp.user}
          reviews={mp.reviewsByProduct[activeProduct.id] ?? []}
          isFavorite={mp.favorites.includes(activeProduct.id)}
          chatMessages={mp.chatsBySeller[activeProduct.storeId] ?? []}
          onBack={() => navigateTo(previousRoute === "product-detail" ? "home" : previousRoute)}
          onVisitStore={(storeId) => {
            setSelectedStoreId(storeId);
            navigateTo("store-detail");
          }}
          onToggleFavorite={mp.toggleFavorite}
          onAddToCart={handleAddToCart}
          onBuyNow={handleBuyNow}
          onAddReview={(productId, review) => {
            mp.addReview(productId, review);
            showToast("Review submitted!");
          }}
          onSendMessage={mp.sendSellerMessage}
        />
      )}

      {route === "store-detail" && activeStore && (
        <StoreDetailPage
          store={activeStore}
          listings={mp.listings}
          favorites={mp.favorites}
          onBack={() => navigateTo(previousRoute === "store-detail" ? "home" : previousRoute)}
          onSelectProduct={(item) => {
            setSelectedProductId(item.id);
            navigateTo("product-detail");
          }}
          onToggleFavorite={mp.toggleFavorite}
          onAddToCart={(item) => handleAddToCart(item, 1)}
        />
      )}

      {route === "cart" && (
        <CartPage
          cart={mp.cart}
          listings={mp.listings}
          onBack={() => navigateTo("home")}
          onExplore={() => navigateTo("discover")}
          onUpdateQty={mp.updateCartQuantity}
          onRemove={mp.removeFromCart}
          onToggleSelect={mp.toggleCartItemSelection}
          onToggleSelectAll={mp.toggleSelectAllCart}
          onCheckout={() => {
            setBuyNowDraft(null);
            navigateTo("checkout");
          }}
          onSelectProduct={(item) => {
            setSelectedProductId(item.id);
            navigateTo("product-detail");
          }}
        />
      )}

      {route === "checkout" && (
        <CheckoutPage
          items={checkoutItems}
          user={mp.user}
          onBack={() => navigateTo(buyNowDraft ? "product-detail" : "cart")}
          onUpdateAddress={(updates) => mp.updateUserProfile(updates)}
          onPlaceOrder={(payload) => {
            const newOrder = mp.placeOrder({
              ...payload,
              fromCart: !buyNowDraft,
            });
            setBuyNowDraft(null);
            setSelectedOrderId(newOrder.id);
            navigateTo("order-confirmation");
          }}
        />
      )}

      {route === "order-confirmation" && latestConfirmedOrder && (
        <OrderConfirmationPage
          order={latestConfirmedOrder}
          onTrackOrder={(orderId) => {
            setSelectedOrderId(orderId);
            navigateTo("order-tracking");
          }}
          onContinueShopping={() => navigateTo("home")}
        />
      )}

      {route === "order-tracking" && (
        <OrderTrackingPage
          orders={mp.orders}
          selectedOrderId={selectedOrderId}
          onSelectOrder={setSelectedOrderId}
          onAdvanceStage={(orderId) => {
            mp.advanceOrderStage(orderId);
            showToast("Order status updated");
          }}
          onBack={() => navigateTo("home")}
          onShopMore={() => navigateTo("discover")}
        />
      )}

      {route === "profile" && (
        <ProfilePage
          user={mp.user}
          orders={mp.orders}
          favorites={mp.favorites}
          listings={mp.listings}
          userStore={mp.userStore}
          onNavigate={navigateTo}
          onSelectOrder={(orderId) => {
            setSelectedOrderId(orderId);
            navigateTo("order-tracking");
          }}
          onSelectProduct={(item) => {
            setSelectedProductId(item.id);
            navigateTo("product-detail");
          }}
          onToggleFavorite={mp.toggleFavorite}
          onAddToCart={(item) => handleAddToCart(item, 1)}
          onUpdateProfile={mp.updateUserProfile}
          onLogout={mp.logoutUser}
          onOpenAdvisor={() => {
            setAdvisorMode("buyer");
            setAdvisorOpen(true);
          }}
        />
      )}

      {route === "my-store" && (
        <MyStorePage
          user={mp.user}
          userStore={mp.userStore}
          listings={mp.listings}
          orders={mp.orders}
          initialModalMode={storeModalMode}
          onClearInitialModal={() => setStoreModalMode("none")}
          onSaveStore={(payload) => {
            mp.createOrUpdateStore(payload);
            showToast("Store profile saved");
          }}
          onUpdateKtp={(ktp) => {
            mp.updateStoreKtpVerification(ktp);
            showToast(
              ktp.status === "verified"
                ? "KTP Seller Identity verified!"
                : "KTP verification submitted"
            );
          }}
          onAddListing={(payload) => {
            mp.addListing(payload);
            showToast("Listing published to PIBMarket!");
          }}
          onUpdateListing={(id, updates) => {
            mp.updateListing(id, updates);
            showToast("Listing updated");
          }}
          onDeleteListing={(id) => {
            mp.deleteListing(id);
            showToast("Listing removed");
          }}
          onOpenDashboard={() => navigateTo("seller-dashboard")}
          onAdvanceOrderStage={mp.advanceOrderStage}
          onOpenSellerAdvisor={() => {
            setAdvisorMode("seller");
            setAdvisorOpen(true);
          }}
          onBackToProfile={() => navigateTo("profile")}
        />
      )}

      {route === "seller-dashboard" && (
        <SellerDashboardPage
          userStore={mp.userStore}
          listings={mp.listings}
          orders={mp.orders}
          onBack={() => navigateTo("my-store")}
          onOpenSellerAdvisor={() => {
            setAdvisorMode("seller");
            setAdvisorOpen(true);
          }}
        />
      )}

      {/* Fixed Bottom Nav (hidden on product-detail & checkout so sticky CTA bars never overlap) */}
      {route !== "product-detail" && route !== "checkout" && (
        <MobileBottomNav
          currentRoute={route}
          onNavigate={navigateTo}
          onOpenAddSheet={() => setShowAddSheet(true)}
        />
      )}

      <AddActionSheet
        open={showAddSheet}
        hasStore={Boolean(mp.userStore)}
        onClose={() => setShowAddSheet(false)}
        onSelectAction={handleAddAction}
      />

      <AdvisorModal
        key={advisorMode}
        open={advisorOpen}
        initialMode={advisorMode}
        listings={mp.listings}
        onClose={() => setAdvisorOpen(false)}
      />

      {/* Notifications Drawer */}
      {showNotifications && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex justify-end"
          onClick={() => setShowNotifications(false)}
        >
          <div
            className="w-full max-w-sm bg-white h-full p-5 shadow-2xl border-l border-[#EDE5FF] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between pb-4 border-b border-[#EDE5FF]">
              <div className="flex items-center gap-2">
                <Bell className="w-5 h-5 text-[#4B20DF]" />
                <h2 className="font-bold text-base text-[#25232D]">Notifications</h2>
              </div>
              <button
                type="button"
                onClick={() => setShowNotifications(false)}
                aria-label="Close notifications"
                className="p-1.5 text-[#77718F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto divide-y divide-[#EDE5FF] py-2">
              {mp.notifications.map((n) => (
                <button
                  key={n.id}
                  type="button"
                  onClick={() => {
                    setShowNotifications(false);
                    if (n.orderId) setSelectedOrderId(n.orderId);
                    if (n.route) navigateTo(n.route);
                  }}
                  className="w-full py-3.5 text-left hover:bg-[#F9F7FF] px-2 rounded-xl transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-bold text-xs text-[#25232D]">{n.title}</span>
                    <span className="text-[11px] text-[#77718F] shrink-0">{n.time}</span>
                  </div>
                  <p className="text-xs text-[#77718F] mt-1 leading-relaxed">{n.body}</p>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Subtle Feedback Toast */}
      {toastMsg && (
        <div
          role="status"
          className="fixed bottom-20 lg:bottom-6 left-1/2 -translate-x-1/2 z-50 px-4 py-2.5 rounded-xl bg-[#301078] text-white text-xs font-bold shadow-lg inline-flex items-center gap-2"
        >
          <CheckCircle2 className="w-4 h-4 text-[#FFB500]" />
          <span>{toastMsg}</span>
        </div>
      )}
    </div>
  );
}
