import React from "react";

interface EyebrowProps {
  label: string;
  align?: "center" | "left";
  className?: string;
}

export function Eyebrow({ label, align = "center", className = "" }: EyebrowProps) {
  return (
    <div
      className={`flex items-center ${
        align === "center" ? "justify-center" : "justify-start"
      }`}
    >
      <span
        className={`text-[10px] font-medium uppercase tracking-[0.2em] text-[#6d3fea] sm:text-[11px] sm:tracking-[0.34em] dark:text-[#b8a2f3] ${className}`}
      >
        {label}
      </span>
    </div>
  );
}
