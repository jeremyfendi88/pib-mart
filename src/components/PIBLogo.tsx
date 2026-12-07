import React from "react";

interface PIBLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
  showText?: boolean;
}

const PIB_LOGO_SRC = "/assets/aistudio/pibmarket_logo_transparent.png";

export const PIBLogo: React.FC<PIBLogoProps> = ({
  size = "md",
  light = false,
}) => {
  const heightClasses =
    size === "lg"
      ? "h-12 sm:h-14"
      : size === "sm"
      ? "h-7 sm:h-8"
      : "h-8 sm:h-9";

  const containerClasses = light
    ? size === "lg"
      ? "bg-white/95 px-4 py-2.5 rounded-2xl shadow-md ring-1 ring-[#EDE5FF]/60"
      : size === "sm"
      ? "bg-white/95 px-2.5 py-1 rounded-xl shadow-xs ring-1 ring-[#EDE5FF]/60"
      : "bg-white/95 px-3 py-1.5 rounded-xl shadow-sm ring-1 ring-[#EDE5FF]/60"
    : "";

  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 select-none ${containerClasses}`}
    >
      <img
        src={PIB_LOGO_SRC}
        alt="PIBMarket"
        draggable={false}
        className={`${heightClasses} w-auto object-contain block`}
      />
    </span>
  );
};
