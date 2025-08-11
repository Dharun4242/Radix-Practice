import React from "react";
import { twMerge } from "tailwind-merge";

export default function Button({ variant = "primary", children, className }) {
  const base = "px-4 py-2 rounded text-white font-medium";

  const variants = {
    primary: "bg-blue-600 hover:bg-blue-700",
    secondary: "bg-gray-500 hover:bg-gray-600",
    outline: "border border-gray-400 text-gray-800 bg-white hover:bg-gray-900",
    destructive: "bg-red-600 hover:bg-red-700",
  };

  return (
    <button
      className={twMerge(
        base,
        variants[variant] || variants.primary,
        className
      )}
    >
      {children}
    </button>
  );
}
