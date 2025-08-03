"use client";

import { useState } from "react";
import { User, Search, Heart, ShoppingCart, Menu } from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="w-full px-6 sm:px-10 py-4 border-b border-gray-200 bg-white">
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
          {["Home", "Shop", "About", "Contact"].map((link, i) => (
            <a
              key={i}
              href="#"
              className="text-[16px] font-medium text-black transition-all hover:text-[#B88E2F] hover:"
            >
              {link}
            </a>
          ))}
        </div>

        {/* Right: Icons */}
        <div className="hidden md:flex items-center space-x-6 text-black">
          {[User, Search, Heart, ShoppingCart].map((Icon, i) => (
            <Icon
              key={i}
              className="w-5 h-5 cursor-pointer transition-transform hover:scale-110"
            />
          ))}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-black"
        >
          <Menu className="w-6 h-6" />
        </button>
      </div>

      {/* Mobile Nav Dropdown */}
      {isOpen && (
        <div className="mt-4 md:hidden flex flex-col items-start gap-4">
          {["Home", "Shop", "About", "Contact"].map((link, i) => (
            <a
              key={i}
              href="#"
              className="text-[16px] font-medium text-black transition-all hover:text-[#B88E2F] hover:underline"
            >
              {link}
            </a>
          ))}
          <div className="flex gap-4 mt-2 text-black">
            {[User, Search, Heart, ShoppingCart].map((Icon, i) => (
              <Icon
                key={i}
                className="w-5 h-5 cursor-pointer transition-transform hover:scale-110"
              />
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}
