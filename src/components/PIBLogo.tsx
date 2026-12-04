import React from "react";

interface PIBLogoProps {
  size?: "sm" | "md" | "lg";
  light?: boolean;
  showText?: boolean;
}

export const PIBLogo: React.FC<PIBLogoProps> = ({
  size = "md",
  light = false,
  showText = true,
}) => {
  const iconDims = size === "lg" ? 48 : size === "sm" ? 28 : 34;
  const textSize =
    size === "lg" ? "text-2xl" : size === "sm" ? "text-base" : "text-xl";

  return (
    <span className="inline-flex items-center gap-2.5 shrink-0 select-none">
      <svg
        width={iconDims}
        height={iconDims}
        viewBox="0 0 40 40"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <defs>
          <linearGradient id="pibGrad" x1="4" y1="4" x2="36" y2="36" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#4B20DF" />
            <stop offset="100%" stopColor="#301078" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="36" height="36" rx="11" fill={light ? "#FFFFFF" : "url(#pibGrad)"} />
        <path
          d="M14 14.5C14 11.4624 16.4624 9 19.5 9H20.5C23.5376 9 26 11.4624 26 14.5V16H14V14.5Z"
          stroke={light ? "#4B20DF" : "#FFB500"}
          strokeWidth="2.4"
          strokeLinecap="round"
        />
        <rect
          x="10.5"
          y="15.5"
          width="19"
          height="15"
          rx="4"
          fill={light ? "#4B20DF" : "#FFFFFF"}
        />
        <path
          d="M16.5 23L19.2 25.6L24 20.5"
          stroke={light ? "#FFB500" : "#4B20DF"}
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {showText && (
        <span
          className={`font-extrabold tracking-tight whitespace-nowrap ${textSize} ${
            light ? "text-white" : "text-[#25232D]"
          }`}
        >
          PIB<span className={light ? "text-[#FFB500]" : "text-[#4B20DF]"}>Market</span>
        </span>
      )}
    </span>
  );
};
