import { useCallback, useEffect, useMemo, useState } from "react";
import {
  INITIAL_LISTINGS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_REVIEWS,
  INITIAL_STORES,
} from "../data/marketplaceData";
import type {
  AccountType,
  AppNotification,
  CartItem,
  MarketplaceItem,
  MarketplaceOrder,
  OrderStage,
  PaymentMethod,
  ReviewItem,
  SellerChatMessage,
  SellerKtpVerification,
  StoreProfile,
  UserProfile,
} from "../types/marketplace";
import { formatTimeNow, generateOrderId } from "../utils/format";

const STORAGE_KEY = "pibmarket_state_v1";

interface PersistedState {
  hasCompletedOnboarding: boolean;
  user: UserProfile | null;
  cart: CartItem[];
  favorites: string[];
  orders: MarketplaceOrder[];
  userStore: StoreProfile | null;
  customListings: MarketplaceItem[];
  deletedListingIds: string[];
  listingOverrides: Record<string, Partial<MarketplaceItem>>;
  reviewsByProduct: Record<string, ReviewItem[]>;
  notifications: AppNotification[];
  chatsBySeller: Record<string, SellerChatMessage[]>;
}

const DEFAULT_USER: UserProfile = {
  id: "user-pib-demo",
  fullName: "Kadek Arya Pratama",
  username: "@kadekarya.pib",
  email: "kadek.arya@pib.ac.id",
  phone: "+62 812-3456-7890",
  studentId: "2401030042",
  accountType: "Student",
  isGuest: false,
  avatarInitials: "KA",
  campusAddress: "PIB College Campus, Main Academic Building Lobby A, Tabanan, Bali",
};

const DEFAULT_PERSISTED_STATE: PersistedState = {
  hasCompletedOnboarding: false,
  user: null,
  cart: [
    { itemId: "prod-brownies-box", quantity: 1, selected: true },
  ],
  favorites: ["prod-brownies-box", "prod-pib-tote"],
  orders: INITIAL_ORDERS,
  userStore: null,
  customListings: [],
  deletedListingIds: [],
  listingOverrides: {},
  reviewsByProduct: INITIAL_REVIEWS,
  notifications: INITIAL_NOTIFICATIONS,
  chatsBySeller: {},
};

function loadState(): PersistedState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_PERSISTED_STATE;
    const parsed = JSON.parse(raw) as Partial<PersistedState>;
    return {
      ...DEFAULT_PERSISTED_STATE,
      ...parsed,
      reviewsByProduct: {
        ...INITIAL_REVIEWS,
        ...(parsed.reviewsByProduct ?? {}),
      },
    };
  } catch {
    return DEFAULT_PERSISTED_STATE;
  }
}

export function useMarketplace() {
  const [state, setState] = useState<PersistedState>(loadState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted environments
    }
  }, [state]);

  const stores = useMemo<StoreProfile[]>(() => {
    return state.userStore ? [state.userStore, ...INITIAL_STORES] : INITIAL_STORES;
  }, [state.userStore]);

  const listings = useMemo<MarketplaceItem[]>(() => {
    const baseAndCustom = [...state.customListings, ...INITIAL_LISTINGS];
    return baseAndCustom
      .filter((item) => !state.deletedListingIds.includes(item.id))
      .map((item) => {
        const override = state.listingOverrides[item.id];
        return override ? { ...item, ...override } : item;
      });
  }, [state.customListings, state.deletedListingIds, state.listingOverrides]);

  const loginUser = useCallback((email: string) => {
    const namePart = email.split("@")[0].replace(/[._-]/g, " ");
    const formattedName = namePart
      .split(" ")
      .filter(Boolean)
      .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
      .join(" ");
    const initials = formattedName
      .split(" ")
      .slice(0, 2)
      .map((p) => p[0])
      .join("")
      .toUpperCase() || "PM";

    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      user: {
        ...DEFAULT_USER,
        fullName: formattedName || DEFAULT_USER.fullName,
        username: `@${(email.split("@")[0] || "member").toLowerCase()}`,
        email,
        avatarInitials: initials,
        isGuest: false,
      },
    }));
  }, []);

  const signUpUser = useCallback(
    (payload: {
      fullName: string;
      studentId: string;
      email: string;
      phone: string;
      accountType: AccountType;
    }) => {
      const initials = payload.fullName
        .trim()
        .split(/\s+/)
        .slice(0, 2)
        .map((w) => w[0])
        .join("")
        .toUpperCase() || "PM";
      const username = `@${payload.email.split("@")[0].toLowerCase()}`;

      setState((prev) => ({
        ...prev,
        hasCompletedOnboarding: true,
        user: {
          id: `user-${Date.now()}`,
          fullName: payload.fullName.trim(),
          username,
          email: payload.email.trim(),
          phone: payload.phone.trim(),
          studentId: payload.studentId.trim(),
          accountType: payload.accountType,
          isGuest: false,
          avatarInitials: initials,
          campusAddress: DEFAULT_USER.campusAddress,
        },
      }));
    },
    []
  );

  const continueAsGuest = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: true,
      user: {
        id: "guest-pib",
        fullName: "Campus Guest",
        username: "@guest.pib",
        email: "guest@pib.ac.id",
        phone: "+62 812-0000-1234",
        studentId: "GUEST-PIB",
        accountType: "Student",
        isGuest: true,
        avatarInitials: "GU",
        campusAddress: "PIB College Campus, Main Academic Building Lobby A, Tabanan, Bali",
      },
    }));
  }, []);

  const logoutUser = useCallback(() => {
    setState((prev) => ({
      ...prev,
      hasCompletedOnboarding: false,
      user: null,
    }));
  }, []);

  const updateUserProfile = useCallback((updates: Partial<UserProfile>) => {
    setState((prev) => {
      if (!prev.user) return prev;
      const updated = { ...prev.user, ...updates };
      if (updates.fullName) {
        updated.avatarInitials = updates.fullName
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase() || prev.user.avatarInitials;
      }
      return { ...prev, user: updated };
    });
  }, []);

  const addToCart = useCallback((itemId: string, quantity = 1) => {
    setState((prev) => {
      const existing = prev.cart.find((c) => c.itemId === itemId);
      if (existing) {
        return {
          ...prev,
          cart: prev.cart.map((c) =>
            c.itemId === itemId
              ? { ...c, quantity: c.quantity + quantity, selected: true }
              : c
          ),
        };
      }
      return {
        ...prev,
        cart: [...prev.cart, { itemId, quantity, selected: true }],
      };
    });
  }, []);

  const updateCartQuantity = useCallback((itemId: string, delta: number) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart
        .map((c) =>
          c.itemId === itemId ? { ...c, quantity: Math.max(0, c.quantity + delta) } : c
        )
        .filter((c) => c.quantity > 0),
    }));
  }, []);

  const removeFromCart = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.filter((c) => c.itemId !== itemId),
    }));
  }, []);

  const toggleCartItemSelection = useCallback((itemId: string) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) =>
        c.itemId === itemId ? { ...c, selected: !c.selected } : c
      ),
    }));
  }, []);

  const toggleSelectAllCart = useCallback((selected: boolean) => {
    setState((prev) => ({
      ...prev,
      cart: prev.cart.map((c) => ({ ...c, selected })),
    }));
  }, []);

  const toggleFavorite = useCallback((itemId: string) => {
    setState((prev) => {
      const exists = prev.favorites.includes(itemId);
      return {
        ...prev,
        favorites: exists
          ? prev.favorites.filter((id) => id !== itemId)
          : [...prev.favorites, itemId],
      };
    });
  }, []);

  const placeOrder = useCallback(
    (payload: {
      items: { item: MarketplaceItem; quantity: number }[];
      paymentMethod: PaymentMethod;
      recipientName: string;
      recipientPhone: string;
      shippingAddress: string;
      fromCart: boolean;
    }): MarketplaceOrder => {
      const subtotal = payload.items.reduce(
        (sum, entry) => sum + entry.item.price * entry.quantity,
        0
      );
      const shippingFee = 0; // Free campus pickup & community delivery
      const total = subtotal + shippingFee;
      const orderId = generateOrderId();
      const nowTime = formatTimeNow();
      const paymentStatus =
        payload.paymentMethod === "cod"
          ? "Pending COD"
          : payload.paymentMethod === "qris"
          ? "Paid (Simulated)"
          : "Awaiting Transfer";

      const newOrder: MarketplaceOrder = {
        id: orderId,
        createdAt: `Today, ${nowTime}`,
        estimatedArrival: "Today, Within 45–60 Mins (Campus Courier)",
        items: payload.items.map((entry) => ({
          itemId: entry.item.id,
          name: entry.item.name,
          sellerName: entry.item.sellerName,
          price: entry.item.price,
          quantity: entry.quantity,
          image: entry.item.image,
          visualKey: entry.item.visualKey,
        })),
        subtotal,
        shippingFee,
        total,
        paymentMethod: payload.paymentMethod,
        paymentStatus,
        recipientName: payload.recipientName,
        recipientPhone: payload.recipientPhone,
        shippingAddress: payload.shippingAddress,
        stage: "Order Placed",
        stageTimestamps: {
          "Order Placed": nowTime,
        },
      };

      setState((prev) => {
        const orderedIds = payload.items.map((x) => x.item.id);
        return {
          ...prev,
          orders: [newOrder, ...prev.orders],
          cart: payload.fromCart
            ? prev.cart.filter((c) => !orderedIds.includes(c.itemId))
            : prev.cart,
          notifications: [
            {
              id: `notif-${Date.now()}`,
              title: `Order ${orderId} Placed`,
              body: `Your order of ${payload.items.length} item(s) totaling Rp${total.toLocaleString("id-ID")} is confirmed.`,
              time: "Just now",
              read: false,
              route: "order-tracking",
              orderId,
            },
            ...prev.notifications,
          ],
        };
      });

      return newOrder;
    },
    []
  );

  const advanceOrderStage = useCallback((orderId: string) => {
    const stages: OrderStage[] = [
      "Order Placed",
      "Being Processed",
      "Shipped",
      "On Delivery",
      "Delivered",
    ];
    setState((prev) => ({
      ...prev,
      orders: prev.orders.map((ord) => {
        if (ord.id !== orderId) return ord;
        const idx = stages.indexOf(ord.stage);
        if (idx === -1 || idx >= stages.length - 1) return ord;
        const nextStage = stages[idx + 1];
        return {
          ...ord,
          stage: nextStage,
          stageTimestamps: {
            ...ord.stageTimestamps,
            [nextStage]: formatTimeNow(),
          },
        };
      }),
    }));
  }, []);

  const createOrUpdateStore = useCallback(
    (payload: {
      name: string;
      tagline: string;
      description: string;
      category: string;
      campusLocation: string;
      contactPhone: string;
      accentColor: string;
      ktpVerification?: SellerKtpVerification;
    }) => {
      setState((prev) => {
        const initials = payload.name
          .trim()
          .split(/\s+/)
          .slice(0, 2)
          .map((w) => w[0])
          .join("")
          .toUpperCase() || "MS";
        const newStore: StoreProfile = {
          id: prev.userStore?.id ?? `store-user-${Date.now()}`,
          name: payload.name.trim(),
          tagline: payload.tagline.trim(),
          description: payload.description.trim(),
          category: payload.category,
          verified: true,
          rating: prev.userStore?.rating ?? 5.0,
          totalSales: prev.userStore?.totalSales ?? 18,
          memberSince: "2026",
          campusLocation: payload.campusLocation.trim(),
          contactPhone: payload.contactPhone.trim(),
          accentColor: payload.accentColor,
          initials,
          ownerUserId: prev.user?.id ?? "user-pib-demo",
          ktpVerification: payload.ktpVerification ?? prev.userStore?.ktpVerification,
        };
        return { ...prev, userStore: newStore };
      });
    },
    []
  );

  const updateStoreKtpVerification = useCallback(
    (ktpVerification: SellerKtpVerification) => {
      setState((prev) => {
        if (!prev.userStore) return prev;
        return {
          ...prev,
          userStore: {
            ...prev.userStore,
            ktpVerification,
          },
        };
      });
    },
    []
  );

  const addListing = useCallback(
    (payload: Omit<MarketplaceItem, "id" | "rating" | "reviewCount" | "soldCount" | "soldDisplay">) => {
      const newItem: MarketplaceItem = {
        ...payload,
        id: `custom-${Date.now()}`,
        rating: 5.0,
        reviewCount: 0,
        soldCount: 0,
        soldDisplay: "0",
        isNewArrival: true,
      };
      setState((prev) => ({
        ...prev,
        customListings: [newItem, ...prev.customListings],
      }));
      return newItem;
    },
    []
  );

  const updateListing = useCallback((id: string, updates: Partial<MarketplaceItem>) => {
    setState((prev) => {
      const isCustom = prev.customListings.some((c) => c.id === id);
      if (isCustom) {
        return {
          ...prev,
          customListings: prev.customListings.map((c) =>
            c.id === id ? { ...c, ...updates } : c
          ),
        };
      }
      return {
        ...prev,
        listingOverrides: {
          ...prev.listingOverrides,
          [id]: { ...(prev.listingOverrides[id] ?? {}), ...updates },
        },
      };
    });
  }, []);

  const deleteListing = useCallback((id: string) => {
    setState((prev) => ({
      ...prev,
      customListings: prev.customListings.filter((c) => c.id !== id),
      deletedListingIds: [...prev.deletedListingIds, id],
      cart: prev.cart.filter((c) => c.itemId !== id),
    }));
  }, []);

  const addReview = useCallback(
    (productId: string, review: Omit<ReviewItem, "id" | "createdAt">) => {
      const entry: ReviewItem = {
        ...review,
        id: `rev-${Date.now()}`,
        createdAt: "Just now",
      };
      setState((prev) => ({
        ...prev,
        reviewsByProduct: {
          ...prev.reviewsByProduct,
          [productId]: [entry, ...(prev.reviewsByProduct[productId] ?? [])],
        },
      }));
    },
    []
  );

  const sendSellerMessage = useCallback(
    (storeId: string, storeName: string, text: string) => {
      const buyerMsg: SellerChatMessage = {
        id: `msg-${Date.now()}`,
        sender: "buyer",
        text,
        timestamp: formatTimeNow(),
      };
      const autoReply: SellerChatMessage = {
        id: `msg-${Date.now() + 1}`,
        sender: "seller",
        text: `Hi! Thanks for messaging ${storeName} on PIBMarket. Your item is available for campus pickup or courier delivery today—let us know if you have dietary or custom notes!`,
        timestamp: formatTimeNow(),
      };
      setState((prev) => ({
        ...prev,
        chatsBySeller: {
          ...prev.chatsBySeller,
          [storeId]: [...(prev.chatsBySeller[storeId] ?? []), buyerMsg, autoReply],
        },
      }));
    },
    []
  );

  const markNotificationsRead = useCallback(() => {
    setState((prev) => ({
      ...prev,
      notifications: prev.notifications.map((n) => ({ ...n, read: true })),
    }));
  }, []);

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => !n.read).length,
    [state.notifications]
  );

  const cartCount = useMemo(
    () => state.cart.reduce((sum, item) => sum + item.quantity, 0),
    [state.cart]
  );

  return {
    hasCompletedOnboarding: state.hasCompletedOnboarding,
    user: state.user,
    cart: state.cart,
    cartCount,
    favorites: state.favorites,
    orders: state.orders,
    userStore: state.userStore,
    stores,
    listings,
    reviewsByProduct: state.reviewsByProduct,
    notifications: state.notifications,
    unreadCount,
    chatsBySeller: state.chatsBySeller,
    loginUser,
    signUpUser,
    continueAsGuest,
    logoutUser,
    updateUserProfile,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    toggleCartItemSelection,
    toggleSelectAllCart,
    toggleFavorite,
    placeOrder,
    advanceOrderStage,
    createOrUpdateStore,
    updateStoreKtpVerification,
    addListing,
    updateListing,
    deleteListing,
    addReview,
    sendSellerMessage,
    markNotificationsRead,
  };
}
