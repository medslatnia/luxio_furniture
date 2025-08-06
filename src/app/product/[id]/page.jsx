"use client";
import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import Image from "next/image";
import { supabase } from "../../../lib/supabaseClient";
import { useCart } from "../../../components/layout/CartContext";
import ProductCard from "../../../components/ui/ProductCard";

export default function ProductPage() {
  const { id } = useParams();
  const router = useRouter();
  const { addToCart } = useCart();

  const [product, setProduct] = useState(null);
  const [suggestions, setSuggestions] = useState([]);
  const [loading, setLoading] = useState(true);

  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(null);
  const [selectedSize, setSelectedSize] = useState(null);

  useEffect(() => {
    async function fetchProduct() {
      const { data: prod, error } = await supabase
        .from("products")
        .select("*")
        .eq("id", id)
        .single();

      const { data: sugg } = await supabase
        .from("products")
        .select("*")
        .neq("id", id)
        .limit(4);

      if (!error) {
        setProduct(prod);
        setSuggestions(sugg);
      }
      setLoading(false);
    }

    fetchProduct();
  }, [id]);

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (!product) return <p className="text-center mt-10">Product not found.</p>;

  const handleAddToCart = () => {
    if (!product) return;

    addToCart({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      quantity,
      color: selectedColor || "default",
      size: selectedSize || "default",
    });

    // Optional: navigate after confirming cart update
    // router.push("/cart");
  };

  return (
    <div className="bg-white text-black">
      {/* Product Section */}
      <div className="max-w-6xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-2 gap-12 animate-fadeIn">
        {/* Product Image */}
        <div className="relative w-full h-[500px]">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover rounded-lg shadow-lg"
          />
        </div>

        {/* Product Info */}
        <div>
          <h1 className="text-3xl font-bold">{product.name}</h1>
          <p className="text-lg text-gray-600 mt-2">{product.description}</p>

          {/* Price */}
          <div className="flex items-center gap-4 mt-4">
            <p className="text-2xl font-semibold text-[#B88E2F]">
              Rp {product.price}
            </p>
            {product.old_price && (
              <p className="text-gray-400 line-through">
                Rp {product.old_price}
              </p>
            )}
          </div>

          {/* Color Selection */}
          <div className="mt-6">
            <p className="font-medium">Choose Color:</p>
            <div className="flex gap-3 mt-2">
              {["#000000", "#B88E2F", "#FFFFFF"].map((color) => (
                <button
                  key={color}
                  onClick={() => setSelectedColor(color)}
                  className={`w-8 h-8 rounded-full border ${
                    selectedColor === color
                      ? "ring-2 ring-[#B88E2F]"
                      : "hover:opacity-80"
                  }`}
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
          </div>

          {/* Size Selection */}
          <div className="mt-6">
            <p className="font-medium">Choose Size:</p>
            <div className="flex gap-3 mt-2">
              {["S", "M", "L", "XL"].map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedSize(size)}
                  className={`px-4 py-2 border rounded ${
                    selectedSize === size
                      ? "bg-[#B88E2F] text-white"
                      : "hover:bg-gray-100"
                  }`}
                >
                  {size}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity Selector */}
          <div className="mt-6">
            <p className="font-medium">Quantity:</p>
            <div className="flex items-center gap-4 mt-2">
              <button
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                -
              </button>
              <span className="text-lg">{quantity}</span>
              <button
                onClick={() => setQuantity((q) => q + 1)}
                className="px-3 py-1 border rounded hover:bg-gray-100"
              >
                +
              </button>
            </div>
          </div>

          {/* Add to Cart */}
          <button
            onClick={handleAddToCart}
            className="mt-8 bg-[#B88E2F] text-white px-6 py-3 rounded-md transition-transform duration-300 hover:scale-105 hover:bg-[#a87d28]"
          >
            Add to Cart
          </button>
        </div>
      </div>

      {/* Suggested Products */}
      <div className="max-w-6xl mx-auto px-6 py-12">
        <h2 className="text-2xl font-bold mb-8">You may also like</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {suggestions.map((item) => (
            <ProductCard key={item.id} {...item} />
          ))}
        </div>
      </div>
    </div>
  );
}
