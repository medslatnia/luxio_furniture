"use client";
import ProductCard from "../ui/ProductCard";

export default function ProductGrid({ products = [] }) {
  // Handle empty array
  if (!products.length)
    return <p className="text-center">No products found.</p>;

  // Render grid
  return (
    <div className="mt-10 mb-10 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 px-4 sm:px-6">
      {products.map((product) => (
        <div key={product.id} className="flex justify-center">
          <ProductCard {...product} />
        </div>
      ))}
    </div>
  );
}
