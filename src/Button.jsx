import React from "react";

export default function Button({ value, onClick, variant = "num" }) {
  // Set different styles based on button variant
  const baseClasses = "flex items-center justify-center cursor-pointer select-none active:scale-95 transition-transform rounded-full font-semibold";

  const variantClasses = {
    op: "bg-orange-500 text-white",
    func: "bg-gray-600 text-white",
    num: "bg-gray-700 text-white",
  };

  return (
    <button
      type="button"
      onClick={() => onClick(value)}
      className={`${baseClasses} ${variantClasses[variant]} h-14 w-14 text-xl`}
    >
      {value}
    </button>
  );
}
