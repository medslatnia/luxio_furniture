"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import { Filter as FilterIcon, Search as SearchIcon } from "lucide-react";
import ProductGrid from "../ui/ProductGrid";

export default function ProductExplorer({ limit = 12 }) {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [filterOpen, setFilterOpen] = useState(false);

  useEffect(() => {
    async function fetchProducts() {
      setLoading(true);

      let query = supabase
        .from("products")
        .select("*")
        .order("id", { ascending: true })
        .limit(limit);

      if (search) {
        query = query.ilike("name", `%${search}%`);
      }

      const { data, error } = await query;
      setProducts(error ? [] : data || []);
      setLoading(false);
    }

    fetchProducts();
  }, [search, limit]);

  return (
    <div className="px-6">
      {/* Search + Filter */}
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mt-8 mb-6">
        {/* Search Bar */}
        <div className="relative w-full sm:w-1/2">
          <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full border border-gray-300 rounded-md pl-10 pr-4 py-2 focus:outline-none focus:ring-2 focus:ring-[#B88E2F] focus:border-[#B88E2F]"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Filter Button */}
        <button
          onClick={() => setFilterOpen(!filterOpen)}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md hover:bg-gray-100 transition"
        >
          <FilterIcon className="w-5 h-5 text-gray-600" />
          <span className="text-sm font-medium">Filters</span>
        </button>
      </div>

      {/* Filter Panel */}
      {filterOpen && (
        <div className="p-4 bg-gray-100 rounded-md mb-6">
          <p className="text-gray-700">Filter options go here...</p>
        </div>
      )}

      {/* Loader / Products */}
      {loading ? (
        <div className="flex justify-center items-center h-64">
          <div className="w-12 h-12 border-4 border-[#B88E2F] border-t-transparent rounded-full animate-spin"></div>
        </div>
      ) : (
        <ProductGrid products={products} />
      )}
    </div>
  );
}
