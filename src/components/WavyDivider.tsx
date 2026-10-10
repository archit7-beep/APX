"use client";

import React from "react";

interface WavyDividerProps {
  position?: "top" | "bottom";
  colorDark?: string;
  colorLight?: string;
  className?: string;
  flip?: boolean;
}

export default function WavyDivider({
  position = "bottom",
  colorDark = "#111111",
  colorLight = "#F4F1ED",
  className = "",
  flip = false,
}: WavyDividerProps) {
  return (
    <div
      className={`w-full overflow-hidden leading-none select-none pointer-events-none block -mt-[1px] -mb-[1px] ${className}`}
      style={{
        backgroundColor: colorLight, // Always transparent or light background
      }}
    >
      <svg
        viewBox="0 0 1440 80"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`w-full h-12 sm:h-16 md:h-20 block ${flip ? "-scale-x-100" : ""}`}
        preserveAspectRatio="none"
      >
        {position === "bottom" ? (
          // Dark section waving DOWN into the Light background
          <path
            d="M0,0 L1440,0 L1440,32 C1280,68 1120,8 960,48 C800,82 640,18 460,56 C300,12 150,60 0,24 Z"
            fill={colorDark}
          />
        ) : (
          // Dark section rising UP into the Light background
          <path
            d="M0,56 C150,18 300,68 460,30 C640,78 800,16 960,52 C1120,12 1280,64 1440,24 L1440,80 L0,80 Z"
            fill={colorDark}
          />
        )}
      </svg>
    </div>
  );
}
