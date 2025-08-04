"use client";
import { useState, useEffect } from "react";
import { supabase } from "../../lib/supabaseClient";
import {
  Search as SearchIcon,
  Filter as FilterIcon,
  Grid as GridIcon,
  ArrowUpDown,
} from "lucide-react";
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
      {/* Search & Icons Row */}
      <div className="flex items-center justify-between mt-10 mb-8 gap-4">
        {/* Search Bar */}
        <div className="relative flex-1 max-w-xl">
          <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 w-5 h-5" />
          <input
            type="text"
            placeholder="Search products..."
            className="w-full bg-white border border-gray-300 rounded-md pl-12 pr-5 py-3 shadow-sm focus:outline-none focus:ring-1 focus:ring-[#B88E2F] focus:border-[#B88E2F] transition"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {/* Icons */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => setFilterOpen(!filterOpen)}
            className="p-3 bg-white border border-gray-300 rounded-md shadow-sm hover:shadow-md hover:bg-gray-50 transition"
          >
            <FilterIcon className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-3 bg-white border border-gray-300 rounded-md shadow-sm hover:shadow-md hover:bg-gray-50 transition">
            <GridIcon className="w-5 h-5 text-gray-700" />
          </button>
          <button className="p-3 bg-white border border-gray-300 rounded-md shadow-sm hover:shadow-md hover:bg-gray-50 transition">
            <ArrowUpDown className="w-5 h-5 text-gray-700" />
          </button>
        </div>
      </div>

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
