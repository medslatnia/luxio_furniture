"use client";
import { useState } from "react";
import Image from "next/image";
import { Check } from "lucide-react"; // Import Check icon
import { useCart } from "../layout/CartContext";

export default function ProductCard({
  id,
  image,
  name,
  description,
  price,
  old_price,
  label,
}) {
  const { addToCart } = useCart();
  const [showNotification, setShowNotification] = useState(false);

  const handleAddToCart = () => {
    addToCart({ id, image, name, price });

    // Show notification for 2 seconds
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 2000);
  };

  return (
    <div className="relative group w-[250px] h-[420px] bg-[#F4F5F7] rounded-lg shadow hover:shadow-lg overflow-hidden transition-all duration-300">
      {/* Label */}
      {label && (
        <span className="absolute top-3 left-3 z-10 bg-red-500 text-white text-xs px-2 py-1 rounded">
          {label}
        </span>
      )}

      {/* Image + Hover Overlay */}
      <div className="relative h-[60%] w-full">
        <Image src={image} alt={name} fill className="object-cover" />
        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition duration-300"></div>

        {/* Add to Cart Button */}
        <button
          onClick={handleAddToCart}
          className="absolute bottom-3 left-1/2 transform -translate-x-1/2 opacity-0 group-hover:opacity-100 group-hover:translate-y-0 translate-y-4 transition-all duration-300 bg-white text-black px-4 py-1 text-xs rounded shadow hover:bg-gray-100"
        >
          Add to cart
        </button>
      </div>

      {/* Content */}
      <div className="p-3 h-[40%] flex flex-col justify-between">
        <div>
          <h3 className="text-sm font-semibold">{name}</h3>
          <p className="text-xs text-gray-500 mt-1">{description}</p>
        </div>
        <div className="mt-2">
          <p className="text-sm font-semibold text-[#B88E2F]">{price}$</p>
          {old_price && (
            <p className="text-xs text-gray-400 line-through">{old_price}$</p>
          )}
        </div>
      </div>

      {/* Animated Notification with Check Icon */}
      {showNotification && (
        <div className="absolute top-2 right-2 flex items-center gap-2 bg-[#B88E2F] text-white text-xs px-3 py-1 rounded shadow-lg animate-fade-in-out">
          <Check size={14} className="text-white" />
          <span>Added to cart</span>
        </div>
      )}
    </div>
  );
}
