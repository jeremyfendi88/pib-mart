export type AccountType = "Student" | "Lecturer" | "Staff";

export type PageRoute =
  | "home"
  | "discover"
  | "product-detail"
  | "store-detail"
  | "cart"
  | "checkout"
  | "order-confirmation"
  | "order-tracking"
  | "profile"
  | "my-store"
  | "seller-dashboard";

export type ListingKind = "product" | "service";

export type ListingCategory =
  | "Food & Beverage"
  | "Merchandise"
  | "Stationery"
  | "Design & Media"
  | "Tutoring"
  | "Handmade";

export type VisualArtKey =
  | "brownies"
  | "coffee"
  | "tote"
  | "design"
  | "stationery"
  | "hoodie"
  | "matcha"
  | "branding"
  | "photography"
  | "video"
  | "tutoring"
  | "tumbler"
  | "lanyard"
  | "craft";

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ReviewItem {
  id: string;
  authorName: string;
  authorRole: AccountType;
  rating: number;
  comment: string;
  createdAt: string;
}

export interface MarketplaceItem {
  id: string;
  kind: ListingKind;
  name: string;
  category: ListingCategory;
  price: number;
  originalPrice?: number;
  discountPercent?: number;
  rating: number;
  reviewCount: number;
  soldCount: number;
  soldDisplay: string;
  stock: number;
  storeId: string;
  sellerName: string;
  sellerVerified: boolean;
  description: string;
  image?: string;
  visualKey: VisualArtKey;
  galleryColors?: string[];
  specs: ProductSpec[];
  isDeal?: boolean;
  isPopular?: boolean;
  isNewArrival?: boolean;
  isBestSeller?: boolean;
  ownerUserId?: string;
}

export type KtpVerificationStatus = "unverified" | "pending" | "verified";

export interface SellerKtpVerification {
  fullNameOnKtp: string;
  nik: string;
  ktpImageName?: string;
  ktpImagePreview?: string;
  status: KtpVerificationStatus;
  submittedAt?: string;
}

export interface StoreProfile {
  id: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  verified: boolean;
  rating: number;
  totalSales: number;
  memberSince: string;
  campusLocation: string;
  contactPhone: string;
  accentColor: string;
  initials: string;
  ownerUserId?: string;
  ktpVerification?: SellerKtpVerification;
}

export interface UserProfile {
  id: string;
  fullName: string;
  username: string;
  email: string;
  phone: string;
  studentId: string;
  accountType: AccountType;
  isGuest: boolean;
  avatarInitials: string;
  campusAddress: string;
}

export interface CartItem {
  itemId: string;
  quantity: number;
  selected: boolean;
}

export type PaymentMethod = "cod" | "bank_transfer" | "qris";

export type OrderStage =
  | "Order Placed"
  | "Being Processed"
  | "Shipped"
  | "On Delivery"
  | "Delivered";

export interface OrderLineItem {
  itemId: string;
  name: string;
  sellerName: string;
  price: number;
  quantity: number;
  image?: string;
  visualKey: VisualArtKey;
}

export interface MarketplaceOrder {
  id: string;
  createdAt: string;
  estimatedArrival: string;
  items: OrderLineItem[];
  subtotal: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: "Paid (Simulated)" | "Pending COD" | "Awaiting Transfer";
  recipientName: string;
  recipientPhone: string;
  shippingAddress: string;
  stage: OrderStage;
  stageTimestamps: Partial<Record<OrderStage, string>>;
}

export interface AppNotification {
  id: string;
  title: string;
  body: string;
  time: string;
  read: boolean;
  route?: PageRoute;
  orderId?: string;
}

export interface SellerChatMessage {
  id: string;
  sender: "buyer" | "seller";
  text: string;
  timestamp: string;
}

export type DiscoverFilter =
  | "for-you"
  | "products"
  | "services"
  | "stores"
  | "deals"
  | "popular"
  | "new-arrivals"
  | "best-sellers";

export type SortOption = "recommended" | "price-asc" | "price-desc" | "rating" | "most-sold";
