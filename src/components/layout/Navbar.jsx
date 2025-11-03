"use client";
import { useState } from "react";
import { User, Search, Heart, ShoppingCart, Menu } from "lucide-react";
import { useCart } from "../layout/CartContext"; // Make sure path is correct
import CartPanel from "./CartPanel";
import Link from "next/link";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const { cart } = useCart();

  // Calculate total quantity
  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="w-full px-6 sm:px-10 py-4 border-b border-gray-200 bg-white relative">
      <div className="flex items-center justify-between">
        {/* Left: Logo + Brand */}
        <div
          className="flex items-center space-x-2 text-[28px] font-bold"
          style={{ fontFamily: "Montserrat" }}
        >
          <img src="/icons/logo.png" alt="Logo" className="h-10 w-auto" />
          <span>Luxio</span>
        </div>

        {/* Desktop Nav Links */}
        <div className="hidden md:flex space-x-8">
          {[
            { name: "Home", href: "/" },
            { name: "Shop", href: "/shop" },
            { name: "About", href: "/about" },
            { name: "Contact", href: "/contact" },
          ].map((link, i) => (
            <Link
              key={i}
              href={link.href}
              className="text-[16px] font-medium text-black transition-all hover:text-[#B88E2F]"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center space-x-6 text-black relative">
          <User className="w-5 h-5 cursor-pointer transition-transform hover:scale-110" />
          <Search
            onClick={() => (window.location.href = "/shop")}
            className="w-5 h-5 cursor-pointer transition-transform hover:scale-110"
          />

          <Heart className="w-5 h-5 cursor-pointer transition-transform hover:scale-110" />

          {/* Cart Icon with Badge */}
          <div className="relative">
            <ShoppingCart
              className="w-5 h-5 cursor-pointer transition-transform hover:scale-110"
              onClick={() => setCartOpen(!cartOpen)}
            />
            {totalQuantity > 0 && (
              <span className="absolute -top-2 -right-2 bg-[red] text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center">
                {totalQuantity}
              </span>
            )}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-black"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Cart Panel */}
      {cartOpen && <CartPanel />}
    </nav>
  );
}
