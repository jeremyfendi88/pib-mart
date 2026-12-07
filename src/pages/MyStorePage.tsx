import React, { useEffect, useState } from "react";
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  CreditCard,
  Edit3,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Sparkles,
  Store,
  Trash2,
  Upload,
  X,
} from "lucide-react";
import type {
  ListingCategory,
  ListingKind,
  MarketplaceItem,
  MarketplaceOrder,
  SellerKtpVerification,
  StoreProfile,
  UserProfile,
  VisualArtKey,
} from "../types/marketplace";
import { formatRupiah } from "../utils/format";
import { ProductVisual } from "../components/ProductVisual";

interface MyStorePageProps {
  user: UserProfile | null;
  userStore: StoreProfile | null;
  listings: MarketplaceItem[];
  orders: MarketplaceOrder[];
  initialModalMode: "none" | "add-product" | "add-service" | "create-store";
  onClearInitialModal: () => void;
  onSaveStore: (payload: {
    name: string;
    tagline: string;
    description: string;
    category: string;
    campusLocation: string;
    contactPhone: string;
    accentColor: string;
    ktpVerification?: SellerKtpVerification;
  }) => void;
  onUpdateKtp: (ktp: SellerKtpVerification) => void;
  onAddListing: (
    payload: Omit<MarketplaceItem, "id" | "rating" | "reviewCount" | "soldCount" | "soldDisplay">
  ) => void;
  onUpdateListing: (id: string, updates: Partial<MarketplaceItem>) => void;
  onDeleteListing: (id: string) => void;
  onOpenDashboard: () => void;
  onAdvanceOrderStage: (orderId: string) => void;
  onOpenSellerAdvisor: () => void;
  onBackToProfile?: () => void;
}

const VISUAL_PRESETS: { key: VisualArtKey; label: string; image?: string }[] = [
  {
    key: "brownies",
    label: "Bakery / Snack",
    image: "/src/assets/images/product_brownies_box_1796371953726.jpg",
  },
  {
    key: "coffee",
    label: "Beverage / Coffee",
    image: "/src/assets/images/product_iced_coffee_1796371953459.jpg",
  },
  {
    key: "tote",
    label: "Merch / Tote",
    image: "/src/assets/images/product_pib_tote_bag_1796371954211.jpg",
  },
  {
    key: "stationery",
    label: "Stationery Kit",
    image: "/src/assets/images/product_campus_stationery_1796371955058.jpg",
  },
  {
    key: "design",
    label: "Design Studio",
    image: "/src/assets/images/product_design_studio_1796371955512.jpg",
  },
  { key: "hoodie", label: "Apparel Graphic" },
  { key: "branding", label: "Branding Kit Graphic" },
  { key: "tutoring", label: "Tutoring Graphic" },
];

const PRESET_STORE_CATEGORIES = [
  "Food & Beverage",
  "Design & Media",
  "Merchandise",
  "Stationery & Tutoring",
] as const;

const isPresetStoreCategory = (category?: string): boolean =>
  Boolean(category && (PRESET_STORE_CATEGORIES as readonly string[]).includes(category));

export const MyStorePage: React.FC<MyStorePageProps> = ({
  user,
  userStore,
  listings,
  orders,
  initialModalMode,
  onClearInitialModal,
  onSaveStore,
  onUpdateKtp,
  onAddListing,
  onUpdateListing,
  onDeleteListing,
  onOpenDashboard,
  onAdvanceOrderStage,
  onOpenSellerAdvisor,
  onBackToProfile,
}) => {
  const [showStoreForm, setShowStoreForm] = useState(false);
  const [storeName, setStoreName] = useState(userStore?.name ?? "Nusa Campus Studio");
  const [storeTagline, setStoreTagline] = useState(
    userStore?.tagline ?? "Fresh snacks & digital creativity by PIB students"
  );
  const [storeDesc, setStoreDesc] = useState(
    userStore?.description ??
      "Official PIB student storefront offering quality goods and fast campus delivery."
  );
  const [storeCategory, setStoreCategory] = useState(() =>
    userStore
      ? isPresetStoreCategory(userStore.category)
        ? userStore.category
        : "Others"
      : "Food & Beverage"
  );
  const [customCategory, setCustomCategory] = useState(() =>
    userStore && !isPresetStoreCategory(userStore.category)
      ? userStore.category
      : ""
  );
  const [storeLocation, setStoreLocation] = useState(
    userStore?.campusLocation ?? "PIB Main Student Center"
  );
  const [storePhone, setStorePhone] = useState(
    userStore?.contactPhone ?? user?.phone ?? "+62 812-3456-7890"
  );
  const [storeColor, setStoreColor] = useState(userStore?.accentColor ?? "#4B20DF");

  // Seller Identity (KTP Verification) state
  const [ktpFullName, setKtpFullName] = useState(
    userStore?.ktpVerification?.fullNameOnKtp ?? user?.fullName ?? ""
  );
  const [ktpNik, setKtpNik] = useState(userStore?.ktpVerification?.nik ?? "");
  const [ktpImageName, setKtpImageName] = useState(
    userStore?.ktpVerification?.ktpImageName ?? ""
  );
  const [ktpImagePreview, setKtpImagePreview] = useState(
    userStore?.ktpVerification?.ktpImagePreview ?? ""
  );
  const [ktpError, setKtpError] = useState<string | null>(null);
  const [showKtpModal, setShowKtpModal] = useState(false);

  // Product modal state
  const [showListingModal, setShowListingModal] = useState(false);
  const [editingItem, setEditingItem] = useState<MarketplaceItem | null>(null);
  const [itemKind, setItemKind] = useState<ListingKind>("product");
  const [itemName, setItemName] = useState("");
  const [itemCategory, setItemCategory] = useState<ListingCategory>("Food & Beverage");
  const [itemPrice, setItemPrice] = useState("35000");
  const [itemOriginalPrice, setItemOriginalPrice] = useState("");
  const [itemStock, setItemStock] = useState("20");
  const [itemDesc, setItemDesc] = useState("");
  const [itemVisual, setItemVisual] = useState<VisualArtKey>("brownies");

  const [activeTab, setActiveTab] = useState<"listings" | "orders">("listings");

  const syncStoreFormFromProfile = (store: StoreProfile) => {
    setStoreName(store.name);
    setStoreTagline(store.tagline);
    setStoreDesc(store.description);
    if (isPresetStoreCategory(store.category)) {
      setStoreCategory(store.category);
      setCustomCategory("");
    } else {
      setStoreCategory("Others");
      setCustomCategory(store.category);
    }
    setStoreLocation(store.campusLocation);
    setStorePhone(store.contactPhone);
    setStoreColor(store.accentColor);
    setKtpFullName(store.ktpVerification?.fullNameOnKtp ?? user?.fullName ?? "");
    setKtpNik(store.ktpVerification?.nik ?? "");
    setKtpImageName(store.ktpVerification?.ktpImageName ?? "");
    setKtpImagePreview(store.ktpVerification?.ktpImagePreview ?? "");
    setKtpError(null);
  };

  useEffect(() => {
    if (userStore) {
      syncStoreFormFromProfile(userStore);
    }
  }, [userStore]);

  useEffect(() => {
    if (initialModalMode === "create-store") {
      if (userStore) {
        syncStoreFormFromProfile(userStore);
      }
      setShowStoreForm(true);
      onClearInitialModal();
    } else if (initialModalMode === "add-product" || initialModalMode === "add-service") {
      if (!userStore) {
        onSaveStore({
          name: `${user?.fullName?.split(" ")[0] ?? "My"} Campus Store`,
          tagline: "Student-owned store on PIBMarket",
          description: "Verified PIB College community storefront.",
          category: initialModalMode === "add-service" ? "Design & Media" : "Food & Beverage",
          campusLocation: "PIB College Courtyard",
          contactPhone: user?.phone ?? "+62 812-3456-7890",
          accentColor: "#4B20DF",
        });
      }
      setEditingItem(null);
      setItemKind(initialModalMode === "add-service" ? "service" : "product");
      setItemCategory(
        initialModalMode === "add-service" ? "Design & Media" : "Food & Beverage"
      );
      setItemVisual(initialModalMode === "add-service" ? "design" : "brownies");
      setItemName("");
      setItemPrice("45000");
      setItemOriginalPrice("");
      setItemStock("15");
      setItemDesc("");
      setShowListingModal(true);
      onClearInitialModal();
    }
  }, [initialModalMode, userStore, user, onSaveStore, onClearInitialModal]);

  const myListings = userStore
    ? listings.filter((l) => l.storeId === userStore.id)
    : [];

  const handleKtpFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setKtpError(null);
    setKtpImageName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        setKtpImagePreview(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const buildKtpPayload = (requireFields: boolean): SellerKtpVerification | null | undefined => {
    const cleanNik = ktpNik.replace(/\D/g, "");
    const cleanName = ktpFullName.trim();
    const hasAnyInput = Boolean(cleanNik || ktpImagePreview || ktpImageName);

    if (!requireFields && !hasAnyInput) {
      return undefined;
    }

    if (!cleanName) {
      setKtpError("Nama lengkap sesuai KTP wajib diisi.");
      return null;
    }
    if (cleanNik.length !== 16) {
      setKtpError("NIK harus terdiri dari tepat 16 digit angka.");
      return null;
    }
    if (!ktpImagePreview) {
      setKtpError("Unggah foto KTP terlebih dahulu untuk verifikasi.");
      return null;
    }

    setKtpError(null);
    return {
      fullNameOnKtp: cleanName,
      nik: cleanNik,
      ktpImageName: ktpImageName || "ktp-document.jpg",
      ktpImagePreview,
      status: "verified",
      submittedAt: new Date().toLocaleDateString("id-ID", {
        day: "numeric",
        month: "short",
        year: "numeric",
      }),
    };
  };

  const handleStoreSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storeName.trim()) return;
    const resolvedCategory =
      storeCategory === "Others" ? customCategory.trim() : storeCategory;
    if (!resolvedCategory) return;

    const ktpResult = buildKtpPayload(false);
    if (ktpResult === null) return;

    onSaveStore({
      name: storeName,
      tagline: storeTagline,
      description: storeDesc,
      category: resolvedCategory,
      campusLocation: storeLocation,
      contactPhone: storePhone,
      accentColor: storeColor,
      ktpVerification: ktpResult,
    });
    setShowStoreForm(false);
  };

  const handleStandaloneKtpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const ktpResult = buildKtpPayload(true);
    if (!ktpResult) return;
    onUpdateKtp(ktpResult);
    setShowKtpModal(false);
  };

  const openEditListing = (item: MarketplaceItem) => {
    setEditingItem(item);
    setItemKind(item.kind);
    setItemName(item.name);
    setItemCategory(item.category);
    setItemPrice(String(item.price));
    setItemOriginalPrice(item.originalPrice ? String(item.originalPrice) : "");
    setItemStock(String(item.stock));
    setItemDesc(item.description);
    setItemVisual(item.visualKey);
    setShowListingModal(true);
  };

  const openNewListing = (kind: ListingKind) => {
    setEditingItem(null);
    setItemKind(kind);
    setItemName("");
    setItemCategory(kind === "service" ? "Design & Media" : "Food & Beverage");
    setItemPrice("35000");
    setItemOriginalPrice("");
    setItemStock("20");
    setItemDesc("");
    setItemVisual(kind === "service" ? "design" : "brownies");
    setShowListingModal(true);
  };

  const handleListingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userStore || !itemName.trim()) return;
    const priceNum = Math.max(1000, Number(itemPrice) || 0);
    const origNum = Number(itemOriginalPrice) || undefined;
    const discountPercent =
      origNum && origNum > priceNum
        ? Math.round(((origNum - priceNum) / origNum) * 100)
        : undefined;
    const preset = VISUAL_PRESETS.find((v) => v.key === itemVisual);

    if (editingItem) {
      onUpdateListing(editingItem.id, {
        kind: itemKind,
        name: itemName.trim(),
        category: itemCategory,
        price: priceNum,
        originalPrice: origNum,
        discountPercent,
        stock: Math.max(0, Number(itemStock) || 0),
        description: itemDesc.trim() || editingItem.description,
        visualKey: itemVisual,
        image: preset?.image,
      });
    } else {
      onAddListing({
        kind: itemKind,
        name: itemName.trim(),
        category: itemCategory,
        price: priceNum,
        originalPrice: origNum,
        discountPercent,
        stock: Math.max(1, Number(itemStock) || 10),
        storeId: userStore.id,
        sellerName: userStore.name,
        sellerVerified: true,
        description:
          itemDesc.trim() ||
          `Crafted for the PIB College community by ${userStore.name}. Available for campus pickup or delivery.`,
        image: preset?.image,
        visualKey: itemVisual,
        specs: [
          { label: "Category", value: itemCategory },
          { label: "Delivery", value: "PIB Campus Hand-Off" },
        ],
        isDeal: Boolean(discountPercent),
        ownerUserId: user?.id,
      });
    }
    setShowListingModal(false);
  };

  if (!userStore || showStoreForm) {
    return (
      <div className="pb-24 lg:pb-12">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-4">
          {onBackToProfile && (
            <button
              type="button"
              onClick={onBackToProfile}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-[#77718F] hover:text-[#4B20DF]"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Profile</span>
            </button>
          )}
          <div className="bg-white rounded-3xl border border-[#EDE5FF] p-6 sm:p-8 shadow-xs space-y-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-[#4B20DF] text-white flex items-center justify-center">
                  <Store className="w-6 h-6" />
                </div>
                <div>
                  <h1 className="text-xl font-extrabold text-[#25232D]">
                    {userStore ? "Edit Store Profile" : "Create Your PIBMarket Store"}
                  </h1>
                  <p className="text-xs text-[#77718F]">
                    Start selling products or student services to the PIB College community
                  </p>
                </div>
              </div>
              {userStore && (
                <button
                  type="button"
                  onClick={() => setShowStoreForm(false)}
                  className="p-2 text-[#77718F]"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>

            <form onSubmit={handleStoreSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Store Name
                </label>
                <input
                  type="text"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                  required
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Tagline
                </label>
                <input
                  type="text"
                  value={storeTagline}
                  onChange={(e) => setStoreTagline(e.target.value)}
                  required
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label
                    htmlFor="store-primary-category"
                    className="block text-xs font-semibold text-[#25232D] mb-1"
                  >
                    Primary Category
                  </label>
                  <select
                    id="store-primary-category"
                    value={storeCategory}
                    onChange={(e) => setStoreCategory(e.target.value)}
                    className="w-full h-11 px-3 rounded-xl border border-[#EDE5FF] text-sm bg-white outline-none focus:border-[#4B20DF]"
                  >
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Design & Media">Design & Media</option>
                    <option value="Merchandise">Merchandise</option>
                    <option value="Stationery & Tutoring">Stationery & Tutoring</option>
                    <option value="Others">Others</option>
                  </select>
                  {storeCategory === "Others" && (
                    <input
                      type="text"
                      value={customCategory}
                      onChange={(e) => setCustomCategory(e.target.value)}
                      placeholder="Enter your category..."
                      aria-label="Custom Primary Category"
                      required
                      className="mt-2.5 w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                    />
                  )}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Contact Phone
                  </label>
                  <input
                    type="tel"
                    value={storePhone}
                    onChange={(e) => setStorePhone(e.target.value)}
                    className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Campus Pickup / Booth Location
                </label>
                <input
                  type="text"
                  value={storeLocation}
                  onChange={(e) => setStoreLocation(e.target.value)}
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Store Description
                </label>
                <textarea
                  rows={3}
                  value={storeDesc}
                  onChange={(e) => setStoreDesc(e.target.value)}
                  className="w-full p-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1.5">
                  Brand Banner Color
                </label>
                <div className="flex items-center gap-2.5">
                  {["#4B20DF", "#301078", "#D99200", "#1F4E3D"].map((hex) => (
                    <button
                      key={hex}
                      type="button"
                      onClick={() => setStoreColor(hex)}
                      aria-label={`Select color ${hex}`}
                      className={`w-9 h-9 rounded-full border-2 ${
                        storeColor === hex ? "border-[#25232D] scale-110" : "border-transparent"
                      }`}
                      style={{ backgroundColor: hex }}
                    />
                  ))}
                </div>
              </div>

              {/* Seller Identity — Verifikasi KTP */}
              <div className="pt-4 border-t border-[#EDE5FF] space-y-3.5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <CreditCard className="w-4 h-4 text-[#4B20DF]" />
                    <div>
                      <h2 className="text-sm font-bold text-[#25232D]">
                        Seller Identity · Verifikasi KTP
                      </h2>
                      <p className="text-[11px] text-[#77718F]">
                        Verifikasi identitas penjual dengan e-KTP untuk badge kepercayaan pembeli
                      </p>
                    </div>
                  </div>
                  {userStore?.ktpVerification?.status === "verified" && (
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-1 rounded-lg shrink-0">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      KTP Verified
                    </span>
                  )}
                </div>

                {ktpError && (
                  <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                    {ktpError}
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#25232D] mb-1">
                      Nama Lengkap (sesuai KTP)
                    </label>
                    <input
                      type="text"
                      value={ktpFullName}
                      onChange={(e) => setKtpFullName(e.target.value)}
                      placeholder="Sesuai e-KTP Anda"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#25232D] mb-1">
                      NIK (16 Digit)
                    </label>
                    <input
                      type="text"
                      inputMode="numeric"
                      maxLength={16}
                      value={ktpNik}
                      onChange={(e) => setKtpNik(e.target.value.replace(/\D/g, "").slice(0, 16))}
                      placeholder="517102xxxxxxxxxx"
                      className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1.5">
                    Foto e-KTP
                  </label>
                  {ktpImagePreview ? (
                    <div className="p-3 rounded-2xl border border-[#EDE5FF] bg-[#F9F7FF] flex items-center justify-between gap-3">
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={ktpImagePreview}
                          alt="Preview KTP"
                          className="w-20 h-13 rounded-lg object-cover border border-[#EDE5FF] shrink-0"
                        />
                        <div className="min-w-0">
                          <div className="text-xs font-bold text-[#25232D] truncate">
                            {ktpImageName || "e-KTP uploaded"}
                          </div>
                          <div className="text-[11px] text-emerald-700 font-semibold">
                            Siap diverifikasi
                          </div>
                        </div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          setKtpImagePreview("");
                          setKtpImageName("");
                        }}
                        className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 shrink-0"
                      >
                        Hapus
                      </button>
                    </div>
                  ) : (
                    <label className="flex flex-col items-center justify-center gap-1.5 p-4 rounded-2xl border border-dashed border-[#4B20DF]/40 bg-[#F9F7FF] hover:bg-[#EDE5FF]/40 cursor-pointer transition-colors text-center">
                      <Upload className="w-5 h-5 text-[#4B20DF]" />
                      <span className="text-xs font-bold text-[#4B20DF]">
                        Upload Foto KTP (JPG / PNG)
                      </span>
                      <span className="text-[11px] text-[#77718F]">
                        Pastikan NIK dan nama pada KTP terlihat jelas
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={handleKtpFileChange}
                        className="sr-only"
                      />
                    </label>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full h-12 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white font-bold text-sm transition-colors"
              >
                {userStore ? "Save Store Changes" : "Launch My Store"}
              </button>
            </form>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 lg:pb-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-4 lg:pt-8 space-y-6">
        {onBackToProfile && (
          <button
            type="button"
            onClick={onBackToProfile}
            className="inline-flex items-center gap-1.5 text-xs font-bold text-[#77718F] hover:text-[#4B20DF]"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Profile</span>
          </button>
        )}
        {/* Storefront Banner */}
        <section className="bg-white rounded-3xl border border-[#EDE5FF] overflow-hidden shadow-xs">
          <div
            className="h-24 sm:h-32 p-5 flex justify-end items-start"
            style={{
              background: `linear-gradient(135deg, ${userStore.accentColor} 0%, #301078 100%)`,
            }}
          >
            <button
              type="button"
              onClick={() => {
                syncStoreFormFromProfile(userStore);
                setShowStoreForm(true);
              }}
              className="min-h-[36px] px-3 rounded-xl bg-white/15 hover:bg-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 backdrop-blur-xs"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span>Edit Store</span>
            </button>
          </div>

          <div className="px-5 sm:px-7 pb-6 -mt-9 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="flex items-end gap-4">
              <div
                className="w-18 h-18 rounded-2xl border-4 border-white text-white font-extrabold text-xl flex items-center justify-center shadow-md shrink-0"
                style={{ backgroundColor: userStore.accentColor }}
              >
                {userStore.initials}
              </div>
              <div className="pt-9 md:pt-0">
                <div className="flex items-center gap-1.5">
                  <h1 className="text-xl font-extrabold text-[#25232D]">{userStore.name}</h1>
                  <CheckCircle2 className="w-4 h-4 text-[#4B20DF]" />
                </div>
                <p className="text-xs text-[#77718F]">{userStore.tagline}</p>
                <p className="text-xs font-semibold text-[#4B20DF] mt-0.5">
                  {userStore.category} · {userStore.campusLocation}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={onOpenSellerAdvisor}
                className="min-h-[40px] px-3.5 rounded-xl bg-[#FFF6DA] text-[#25232D] hover:bg-[#FFB500] text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Sparkles className="w-4 h-4 text-[#4B20DF]" />
                <span>AI Pricing & Copy</span>
              </button>
              <button
                type="button"
                onClick={onOpenDashboard}
                className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <BarChart3 className="w-4 h-4" />
                <span>Seller Dashboard</span>
              </button>
              <button
                type="button"
                onClick={() => openNewListing("product")}
                className="min-h-[40px] px-4 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-xs font-bold inline-flex items-center gap-1.5 transition-colors"
              >
                <Plus className="w-4 h-4" />
                <span>Add Product</span>
              </button>
            </div>
          </div>
        </section>

        {/* Seller Identity & KTP Verification Card */}
        <section className="bg-white rounded-3xl border border-[#EDE5FF] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-xs">
          <div className="flex items-start sm:items-center gap-3.5">
            <div
              className={`w-12 h-12 rounded-2xl flex items-center justify-center shrink-0 ${
                userStore.ktpVerification?.status === "verified"
                  ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                  : "bg-[#FFF6DA] text-[#D99200]"
              }`}
            >
              {userStore.ktpVerification?.status === "verified" ? (
                <ShieldCheck className="w-6 h-6" />
              ) : (
                <CreditCard className="w-6 h-6" />
              )}
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold text-[#4B20DF]">Seller Identity</span>
                <span
                  className={`text-[11px] font-bold px-2 py-0.5 rounded-md ${
                    userStore.ktpVerification?.status === "verified"
                      ? "bg-emerald-50 text-emerald-700"
                      : "bg-[#FFF6DA] text-[#9A6700]"
                  }`}
                >
                  {userStore.ktpVerification?.status === "verified"
                    ? "KTP Verified"
                    : "Belum Verifikasi KTP"}
                </span>
              </div>
              {userStore.ktpVerification?.status === "verified" ? (
                <p className="text-xs text-[#77718F] mt-1 tabular-nums">
                  {userStore.ktpVerification.fullNameOnKtp} · NIK{" "}
                  {userStore.ktpVerification.nik.slice(0, 4)}••••••••
                  {userStore.ktpVerification.nik.slice(-4)}
                  {userStore.ktpVerification.submittedAt
                    ? ` · Verified ${userStore.ktpVerification.submittedAt}`
                    : ""}
                </p>
              ) : (
                <p className="text-xs text-[#77718F] mt-1">
                  Lengkapi verifikasi e-KTP Anda untuk meningkatkan kepercayaan pembeli di PIBMarket.
                </p>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => {
              syncStoreFormFromProfile(userStore);
              setShowKtpModal(true);
            }}
            className="min-h-[40px] px-4 rounded-xl bg-[#EDE5FF] hover:bg-[#4B20DF] text-[#4B20DF] hover:text-white text-xs font-bold transition-colors shrink-0 self-start sm:self-center"
          >
            {userStore.ktpVerification?.status === "verified"
              ? "Lihat / Ubah KTP"
              : "Verifikasi KTP Sekarang"}
          </button>
        </section>

        {/* Store Tabs */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setActiveTab("listings")}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "listings"
                ? "bg-[#4B20DF] text-white"
                : "bg-white border border-[#EDE5FF] text-[#77718F]"
            }`}
          >
            Products & Services ({myListings.length})
          </button>
          <button
            type="button"
            onClick={() => setActiveTab("orders")}
            className={`min-h-[40px] px-4 rounded-xl text-xs font-bold transition-colors ${
              activeTab === "orders"
                ? "bg-[#4B20DF] text-white"
                : "bg-white border border-[#EDE5FF] text-[#77718F]"
            }`}
          >
            Incoming Orders ({orders.length})
          </button>
        </div>

        {activeTab === "listings" ? (
          myListings.length === 0 ? (
            <div className="bg-white rounded-3xl border border-[#EDE5FF] p-10 text-center space-y-3">
              <Package className="w-12 h-12 text-[#4B20DF] mx-auto" />
              <h2 className="text-lg font-bold text-[#25232D]">No listings in your store yet</h2>
              <p className="text-xs sm:text-sm text-[#77718F] max-w-md mx-auto">
                Add your first product or campus service so PIB College buyers can discover and order from {userStore.name}.
              </p>
              <div className="flex items-center justify-center gap-2.5 pt-1">
                <button
                  type="button"
                  onClick={() => openNewListing("product")}
                  className="min-h-[42px] px-5 rounded-xl bg-[#4B20DF] text-white text-xs font-bold"
                >
                  + Add Product
                </button>
                <button
                  type="button"
                  onClick={() => openNewListing("service")}
                  className="min-h-[42px] px-5 rounded-xl bg-[#EDE5FF] text-[#4B20DF] text-xs font-bold"
                >
                  + Add Service
                </button>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {myListings.map((item) => (
                <div
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#EDE5FF] p-4 flex gap-4 items-center"
                >
                  <div className="w-20 h-20 rounded-xl overflow-hidden border border-[#EDE5FF] shrink-0">
                    <ProductVisual
                      image={item.image}
                      visualKey={item.visualKey}
                      alt={item.name}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-[11px] font-semibold text-[#77718F]">
                      {item.category} · {item.kind === "service" ? "Service" : "Product"}
                    </div>
                    <h3 className="font-bold text-sm text-[#25232D] truncate">{item.name}</h3>
                    <div className="text-sm font-extrabold text-[#4B20DF] tabular-nums mt-0.5">
                      {formatRupiah(item.price)}
                    </div>
                    <div className="flex items-center justify-between mt-2.5">
                      <div className="inline-flex items-center gap-1.5 text-xs">
                        <span className="text-[#77718F]">Stock:</span>
                        <button
                          type="button"
                          onClick={() =>
                            onUpdateListing(item.id, { stock: Math.max(0, item.stock - 1) })
                          }
                          aria-label="Decrease stock"
                          className="w-6 h-6 rounded-md bg-[#F9F7FF] border border-[#EDE5FF] flex items-center justify-center"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="font-bold tabular-nums w-6 text-center">
                          {item.stock}
                        </span>
                        <button
                          type="button"
                          onClick={() => onUpdateListing(item.id, { stock: item.stock + 1 })}
                          aria-label="Increase stock"
                          className="w-6 h-6 rounded-md bg-[#F9F7FF] border border-[#EDE5FF] flex items-center justify-center"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <div className="flex items-center gap-1">
                        <button
                          type="button"
                          onClick={() => openEditListing(item)}
                          aria-label={`Edit ${item.name}`}
                          className="p-2 rounded-lg text-[#4B20DF] hover:bg-[#EDE5FF]"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteListing(item.id)}
                          aria-label={`Delete ${item.name}`}
                          className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )
        ) : (
          <div className="space-y-3">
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
                    {ord.recipientName} — {ord.items.map((i) => `${i.name} ×${i.quantity}`).join(", ")}
                  </div>
                  <div className="text-xs text-[#77718F] tabular-nums mt-0.5">
                    {formatRupiah(ord.total)} · {ord.paymentStatus}
                  </div>
                </div>
                {ord.stage !== "Delivered" && (
                  <button
                    type="button"
                    onClick={() => onAdvanceOrderStage(ord.id)}
                    className="min-h-[38px] px-4 rounded-xl bg-[#4B20DF] text-white text-xs font-bold shrink-0"
                  >
                    Advance Order Stage
                  </button>
                )}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Add / Edit Listing Modal */}
      {showListingModal && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowListingModal(false)}
        >
          <div
            className="w-full max-w-lg bg-white rounded-3xl border border-[#EDE5FF] p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="text-lg font-bold text-[#25232D]">
                {editingItem
                  ? `Edit ${editingItem.name}`
                  : itemKind === "service"
                  ? "Add New Service"
                  : "Add New Product"}
              </h2>
              <button
                type="button"
                onClick={() => setShowListingModal(false)}
                className="p-1.5 text-[#77718F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleListingSubmit} className="space-y-3.5">
              <div className="grid grid-cols-2 gap-2">
                {(["product", "service"] as ListingKind[]).map((k) => (
                  <button
                    key={k}
                    type="button"
                    onClick={() => setItemKind(k)}
                    className={`h-10 rounded-xl text-xs font-bold border capitalize ${
                      itemKind === k
                        ? "bg-[#4B20DF] text-white border-[#4B20DF]"
                        : "bg-[#F9F7FF] text-[#77718F] border-[#EDE5FF]"
                    }`}
                  >
                    {k}
                  </button>
                ))}
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Listing Name
                </label>
                <input
                  type="text"
                  value={itemName}
                  onChange={(e) => setItemName(e.target.value)}
                  placeholder="e.g., Matcha Basque Cheesecake"
                  required
                  className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Category
                  </label>
                  <select
                    value={itemCategory}
                    onChange={(e) => setItemCategory(e.target.value as ListingCategory)}
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm bg-white outline-none focus:border-[#4B20DF]"
                  >
                    <option value="Food & Beverage">Food & Beverage</option>
                    <option value="Merchandise">Merchandise</option>
                    <option value="Stationery">Stationery</option>
                    <option value="Design & Media">Design & Media</option>
                    <option value="Tutoring">Tutoring</option>
                    <option value="Handmade">Handmade</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Visual Style
                  </label>
                  <select
                    value={itemVisual}
                    onChange={(e) => setItemVisual(e.target.value as VisualArtKey)}
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm bg-white outline-none focus:border-[#4B20DF]"
                  >
                    {VISUAL_PRESETS.map((v) => (
                      <option key={v.key} value={v.key}>
                        {v.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Price (Rp)
                  </label>
                  <input
                    type="number"
                    min="1000"
                    value={itemPrice}
                    onChange={(e) => setItemPrice(e.target.value)}
                    required
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Original (Optional)
                  </label>
                  <input
                    type="number"
                    value={itemOriginalPrice}
                    onChange={(e) => setItemOriginalPrice(e.target.value)}
                    placeholder="45000"
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#25232D] mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    min="0"
                    value={itemStock}
                    onChange={(e) => setItemStock(e.target.value)}
                    required
                    className="w-full h-10 px-3 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={itemDesc}
                  onChange={(e) => setItemDesc(e.target.value)}
                  placeholder="Describe ingredients, turnaround time, or campus pickup details..."
                  className="w-full p-3 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-sm font-bold transition-colors"
              >
                {editingItem ? "Update Listing" : "Publish to PIBMarket"}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Standalone KTP Verification Modal */}
      {showKtpModal && (
        <div
          className="fixed inset-0 z-50 bg-[#25232D]/50 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowKtpModal(false)}
        >
          <div
            className="w-full max-w-md bg-white rounded-3xl border border-[#EDE5FF] p-6 shadow-2xl max-h-[90vh] overflow-y-auto space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#EDE5FF] text-[#4B20DF] flex items-center justify-center">
                  <CreditCard className="w-5 h-5" />
                </div>
                <div>
                  <h2 className="text-base font-bold text-[#25232D]">
                    Seller Identity · Verifikasi KTP
                  </h2>
                  <p className="text-[11px] text-[#77718F]">
                    Data e-KTP disimpan aman secara lokal di perangkat Anda
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowKtpModal(false)}
                aria-label="Close KTP verification"
                className="p-1.5 text-[#77718F]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {ktpError && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {ktpError}
              </div>
            )}

            <form onSubmit={handleStandaloneKtpSubmit} className="space-y-3.5">
              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  Nama Lengkap (sesuai KTP)
                </label>
                <input
                  type="text"
                  value={ktpFullName}
                  onChange={(e) => setKtpFullName(e.target.value)}
                  placeholder="Sesuai e-KTP Anda"
                  required
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1">
                  NIK (16 Digit)
                </label>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={16}
                  value={ktpNik}
                  onChange={(e) => setKtpNik(e.target.value.replace(/\D/g, "").slice(0, 16))}
                  placeholder="517102xxxxxxxxxx"
                  required
                  className="w-full h-11 px-3.5 rounded-xl border border-[#EDE5FF] text-sm tabular-nums outline-none focus:border-[#4B20DF]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#25232D] mb-1.5">
                  Foto e-KTP
                </label>
                {ktpImagePreview ? (
                  <div className="p-3 rounded-2xl border border-[#EDE5FF] bg-[#F9F7FF] flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={ktpImagePreview}
                        alt="Preview KTP"
                        className="w-20 h-13 rounded-lg object-cover border border-[#EDE5FF] shrink-0"
                      />
                      <span className="text-xs font-bold text-[#25232D] truncate">
                        {ktpImageName || "e-KTP uploaded"}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setKtpImagePreview("");
                        setKtpImageName("");
                      }}
                      className="px-2.5 py-1.5 rounded-lg text-xs font-semibold text-red-600 hover:bg-red-50 shrink-0"
                    >
                      Ganti
                    </button>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center gap-1.5 p-5 rounded-2xl border border-dashed border-[#4B20DF]/40 bg-[#F9F7FF] hover:bg-[#EDE5FF]/40 cursor-pointer transition-colors text-center">
                    <Upload className="w-5 h-5 text-[#4B20DF]" />
                    <span className="text-xs font-bold text-[#4B20DF]">
                      Upload Foto KTP (JPG / PNG)
                    </span>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleKtpFileChange}
                      className="sr-only"
                    />
                  </label>
                )}
              </div>

              <button
                type="submit"
                className="w-full h-11 rounded-xl bg-[#4B20DF] hover:bg-[#301078] text-white text-sm font-bold transition-colors"
              >
                Simpan & Verifikasi KTP
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
