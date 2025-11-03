"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function Hero() {
  const [isVisible, setIsVisible] = useState(false);
  const router = useRouter(); // ✅ fix

  useEffect(() => {
    const timeout = setTimeout(() => setIsVisible(true), 100);
    return () => clearTimeout(timeout);
  }, []);

  return (
    <section className="relative w-full h-[90vh] min-h-[600px]">
      {/* Background Image */}
      <Image
        src="/images/hero.png"
        alt="New Collection"
        fill
        priority
        className="object-cover object-bottom"
      />

      {/* Content Box */}
      <div
        className={`absolute top-1/3 right-1/4 max-w-[400px] w-[90%] 
                    bg-[#FFF3E3] p-6 sm:p-8 text-center sm:text-left
                    transition-all duration-1000 ease-in-out
                    ${
                      isVisible
                        ? "opacity-100 translate-y-0"
                        : "opacity-0 translate-y-10"
                    }
                    sm:right-1/4 right-1/2 translate-x-1/2 sm:translate-x-0 rounded-md shadow-lg`}
      >
        <p className="text-sm uppercase tracking-wider text-gray-700">
          New Arrival
        </p>
        <h1 className="text-2xl sm:text-3xl font-bold text-[#B88E2F] mt-2">
          Discover Our New Collection
        </h1>
        <p className="mt-3 text-sm sm:text-base text-gray-600">
          Upgrade your space with timeless designs crafted for style, comfort,
          and durability.
        </p>
        <button
          onClick={() => router.push("/shop")}
          className="mt-6 bg-[#B88E2F] text-white px-6 py-3 rounded-md transition-all duration-300 hover:scale-105 hover:bg-[#a87d28]"
        >
          Buy Now
        </button>
      </div>
    </section>
  );
}
