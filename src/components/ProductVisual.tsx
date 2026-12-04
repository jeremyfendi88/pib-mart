import React, { useState } from "react";
import {
  BadgeCheck,
  BookOpen,
  Camera,
  Coffee,
  CupSoda,
  Film,
  Gift,
  Layers,
  Palette,
  Shirt,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import type { VisualArtKey } from "../types/marketplace";

interface ProductVisualProps {
  image?: string;
  visualKey: VisualArtKey;
  alt: string;
  className?: string;
  imageClassName?: string;
}

const ART_STYLES: Record<
  VisualArtKey,
  { bg: string; accent: string; secondary: string; label: string }
> = {
  brownies: {
    bg: "from-[#301078] via-[#4B20DF] to-[#6D44F5]",
    accent: "#FFB500",
    secondary: "#EDE5FF",
    label: "Artisan Bakery",
  },
  coffee: {
    bg: "from-[#25232D] via-[#3D2E5E] to-[#4B20DF]",
    accent: "#FFB500",
    secondary: "#F9F7FF",
    label: "Cold Craft",
  },
  tote: {
    bg: "from-[#EDE5FF] via-[#F9F7FF] to-[#E2D6FF]",
    accent: "#4B20DF",
    secondary: "#FFB500",
    label: "Campus Heritage",
  },
  design: {
    bg: "from-[#301078] via-[#4B20DF] to-[#734CF2]",
    accent: "#FFB500",
    secondary: "#FFFFFF",
    label: "Design Studio",
  },
  stationery: {
    bg: "from-[#4B20DF] via-[#3B17B8] to-[#301078]",
    accent: "#FFB500",
    secondary: "#EDE5FF",
    label: "Study Kit",
  },
  hoodie: {
    bg: "from-[#301078] via-[#411B9F] to-[#4B20DF]",
    accent: "#FFB500",
    secondary: "#EDE5FF",
    label: "PIB Official Apparel",
  },
  matcha: {
    bg: "from-[#1F4E3D] via-[#2B6E57] to-[#3D8B6F]",
    accent: "#FFB500",
    secondary: "#ECFDF5",
    label: "Uji Ceremonial",
  },
  branding: {
    bg: "from-[#25232D] via-[#301078] to-[#4B20DF]",
    accent: "#FFB500",
    secondary: "#EDE5FF",
    label: "Brand Identity",
  },
  photography: {
    bg: "from-[#1F1D2B] via-[#301078] to-[#5432D3]",
    accent: "#FFB500",
    secondary: "#F9F7FF",
    label: "Pro Shoot",
  },
  video: {
    bg: "from-[#301078] via-[#4B20DF] to-[#25232D]",
    accent: "#FFB500",
    secondary: "#EDE5FF",
    label: "4K Motion Cut",
  },
  tutoring: {
    bg: "from-[#EDE5FF] via-[#E1D4FF] to-[#D4C2FF]",
    accent: "#301078",
    secondary: "#4B20DF",
    label: "Peer Mentoring",
  },
  tumbler: {
    bg: "from-[#25232D] via-[#301078] to-[#4B20DF]",
    accent: "#FFB500",
    secondary: "#FFFFFF",
    label: "Campus Gear",
  },
  lanyard: {
    bg: "from-[#EDE5FF] via-[#E6DAFF] to-[#D7C4FF]",
    accent: "#4B20DF",
    secondary: "#301078",
    label: "Campus ID Kit",
  },
  craft: {
    bg: "from-[#7C4D2B] via-[#9C663F] to-[#B87E52]",
    accent: "#FFB500",
    secondary: "#FFF6DA",
    label: "Balinese Craft",
  },
};

function renderVectorIcon(key: VisualArtKey, isLightText: boolean) {
  const strokeColor = isLightText ? "#FFFFFF" : "#301078";
  const cls = "w-11 h-11";
  switch (key) {
    case "coffee":
    case "matcha":
      return <Coffee className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "hoodie":
      return <Shirt className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "branding":
    case "design":
      return <Palette className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "photography":
      return <Camera className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "video":
      return <Film className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "tutoring":
      return <BookOpen className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "stationery":
      return <Layers className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "brownies":
      return <Sparkles className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "tumbler":
      return <CupSoda className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "lanyard":
      return <BadgeCheck className={cls} color={strokeColor} strokeWidth={1.6} />;
    case "craft":
      return <Gift className={cls} color={strokeColor} strokeWidth={1.6} />;
    default:
      return <ShoppingBag className={cls} color={strokeColor} strokeWidth={1.6} />;
  }
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  image,
  visualKey,
  alt,
  className = "",
  imageClassName = "",
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (image && !imgFailed) {
    return (
      <div className={`relative overflow-hidden bg-[#EDE5FF]/40 ${className}`}>
        <img
          src={image}
          alt={alt}
          referrerPolicy="no-referrer"
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover ${imageClassName}`}
        />
      </div>
    );
  }

  const art = ART_STYLES[visualKey] ?? ART_STYLES.tote;
  const isLightBackdrop =
    visualKey === "tote" || visualKey === "tutoring" || visualKey === "lanyard";

  return (
    <div
      role="img"
      aria-label={alt}
      className={`relative overflow-hidden bg-gradient-to-br ${art.bg} flex flex-col items-center justify-center p-4 ${className}`}
    >
      <svg
        className="absolute inset-0 w-full h-full opacity-20 pointer-events-none"
        viewBox="0 0 200 150"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <circle cx="170" cy="25" r="46" stroke={art.accent} strokeWidth="1.5" />
        <circle cx="24" cy="130" r="34" stroke={art.secondary} strokeWidth="1.2" />
        <path d="M0 110 Q 90 70 200 115" stroke={art.accent} strokeWidth="1" strokeDasharray="4 4" />
      </svg>
      <div
        className={`relative z-10 w-16 h-16 rounded-2xl flex items-center justify-center shadow-sm ${
          isLightBackdrop
            ? "bg-white/90 border border-[#4B20DF]/15"
            : "bg-white/15 backdrop-blur-sm border border-white/20"
        }`}
      >
        {renderVectorIcon(visualKey, !isLightBackdrop)}
      </div>
      <span
        className={`relative z-10 mt-2.5 text-[11px] font-semibold tracking-wide ${
          isLightBackdrop ? "text-[#301078]" : "text-white/90"
        }`}
      >
        {art.label}
      </span>
    </div>
  );
};
