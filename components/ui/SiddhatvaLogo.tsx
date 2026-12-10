import React from "react";

interface SiddhatvaLogoProps {
  className?: string;
  size?: number;
  strokeWidth?: number;
}

export default function SiddhatvaLogo({
  className = "",
  size = 24,
  strokeWidth = 4.5,
}: SiddhatvaLogoProps) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
    >
      <g
        stroke="currentColor"
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <rect x="16" y="14" width="68" height="72" />
        <path d="M 50 5 V 33" />
        <path d="M 79 49 H 95" />
        <path d="M 5 57 H 22.1 A 29 29 0 1 0 25.3 34.3 C 21.5 40.5, 50 43.5, 50 56 V 86" />
      </g>
    </svg>
  );
}
