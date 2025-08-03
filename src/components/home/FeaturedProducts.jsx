"use client";
import { useEffect, useState } from "react";
import { supabase } from "../../lib/supabaseClient";
import ProductCard from "../ui/ProductCard";

export default function FeaturedProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchProducts() {
      const { data, error } = await supabase
        .from("products")
        .select("*")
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

  if (loading) return <p className="text-center">Loading...</p>;
  if (!products.length)
    return <p className="text-center">No products found.</p>;

  return (
    <section className="py-12 text-center bg-white">
      <h2 className="text-2xl font-bold mb-8">Our Products</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5 px-4 sm:px-6">
        {products.map((product) => (
          <div key={product.id} className="flex justify-center">
            <ProductCard {...product} />
          </div>
        ))}
      </div>

      <button className="mt-10 border border-[#B88E2F] text-[#B88E2F] px-6 py-3 hover:bg-[#B88E2F] hover:text-white transition">
        Show More
      </button>
    </section>
  );
}
