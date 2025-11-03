"use client";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation"; // ✅ import router

export default function RoomInspiration() {
  const sectionRef = useRef(null);
  const [visible, setVisible] = useState(false);
  const router = useRouter(); // ✅ initialize router

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <section
      ref={sectionRef}
      className="bg-[#F9F1E7] py-16 px-6 md:px-10 overflow-hidden"
    >
      <div
        className={`flex flex-col lg:flex-row items-center justify-between gap-10 max-w-7xl mx-auto transition-all duration-700 ease-out ${
          visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-10"
        }`}
      >
        {/* Text Section */}
        <div className="max-w-md text-center lg:text-left">
          <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-snug">
            50+ Beautiful Rooms Inspiration
          </h2>
          <p className="text-gray-700 mb-6 text-base">
            Our designers have crafted a collection of stunning room prototypes
            to spark your imagination.
          </p>
          <button
            onClick={() => router.push("/shop")} // ✅ now works!
            className="bg-black text-white px-6 py-3 font-medium rounded-md transition-transform duration-300 hover:scale-105 hover:bg-gray-800"
          >
            Explore More
          </button>
        </div>

        {/* Images Section */}
        <div className="flex gap-4 overflow-x-auto lg:overflow-visible">
          {[1, 2, 3].map((num, i) => (
            <div
              key={num}
              className={`transition-all duration-700 ease-out transform ${
                visible
                  ? "opacity-100 scale-100 translate-y-0"
                  : "opacity-0 scale-95 translate-y-6"
              }`}
              style={{ transitionDelay: `${i * 200}ms` }}
            >
              <Image
                src={`/images/room${num}.png`}
                alt={`Room ${num}`}
                width={300}
                height={500}
                className="rounded-lg shadow-md"
              />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
