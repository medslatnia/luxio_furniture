"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";

const categories = [
  { name: "Dining", image: "/images/dining.png" },
  { name: "Living", image: "/images/living.png" },
  { name: "Bedroom", image: "/images/bedroom.png" },
];

export default function Categories() {
  const [visibleIndexes, setVisibleIndexes] = useState([]);
  const sectionRef = useRef(null);
  const [hasAnimated, setHasAnimated] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated) {
          categories.forEach((_, i) => {
            setTimeout(() => {
              setVisibleIndexes((prev) => [...prev, i]);
            }, i * 300);
          });
          setHasAnimated(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) observer.observe(sectionRef.current);
    return () => sectionRef.current && observer.unobserve(sectionRef.current);
  }, [hasAnimated]);

  return (
    <section
      ref={sectionRef}
      className="py-16 px-6 text-center bg-white max-w-7xl mx-auto"
    >
      <h2 className="text-3xl font-bold mb-4">Browse The Range</h2>
      <p className="text-gray-700 mb-10 text-base">
        Discover beautifully designed spaces tailored to every style.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {categories.map((cat, index) => (
          <div
            key={cat.name}
            className={`transition-all duration-700 ease-in-out transform ${
              visibleIndexes.includes(index)
                ? "opacity-100 scale-100"
                : "opacity-0 scale-95"
            }`}
          >
            <div className="relative group rounded-lg overflow-hidden shadow-md">
              <Image
                src={cat.image}
                alt={cat.name}
                width={400}
                height={300}
                className="w-full h-auto transition-transform duration-300 group-hover:scale-105"
              />
              {/* Overlay */}
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all duration-300" />
              {/* See More Button */}
              <button
                onClick={() => router.push("/shop")}
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 group-hover:-translate-y-1/3 transition-all duration-300 bg-white text-black px-4 py-2 rounded-md shadow-md text-sm hover:scale-105"
              >
                See more
              </button>
            </div>
            <p className="mt-4 font-medium text-lg">{cat.name}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
