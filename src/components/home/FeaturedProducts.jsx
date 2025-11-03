"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import { useRouter } from "next/navigation";
import ProductCard from "../ui/ProductCard";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
        .order("id", { ascending: true })
        .limit(8);

      if (error) {
        setProducts([]);
      } else {
        setProducts(data || []);
      }
      setLoading(false);
    }

    fetchProducts();
  }, []);

  if (loading)
    return (
      <div className="flex justify-center items-center h-64">
        <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin"></div>
      </div>
    );
  if (!products.length)
    return <p className="text-center">No products found.</p>;

  return (
    <section className="py-12 text-center bg-white">
      {/* Title */}
      <h2 className="text-2xl font-bold">Our Products</h2>

      {/* New descriptive text */}
      <p className="text-gray-600 text-sm mt-2 mb-8">
        Explore our latest collection of premium products designed to match your
        style and comfort.
      </p>

      {/* Products grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4 sm:px-6">
        {products.map((product) => (
          <div key={product.id} className="flex justify-center">
            <ProductCard {...product} />
          </div>
        ))}
      </div>

      {/* Button */}
      <button
        onClick={() => (window.location.href = "/shop")}
        className="mt-10 bg-[#B88E2F] text-white px-6 py-3 font-medium rounded-md transition-transform duration-300 hover:scale-105 hover:bg-white-800"
      >
        Show Shop
      </button>
    </section>
  );
}
