"use client";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useCart } from "./CartContext";
import { Plus, Minus, Trash2 } from "lucide-react";

export default function CartPanel() {
  const { cart, addToCart, decreaseQuantity, removeFromCart } = useCart();
  const router = useRouter();

  const totalPrice = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <div className="absolute right-0 top-full mt-2 w-80 bg-white border border-gray-200 shadow-lg rounded-lg z-50">
      <div className="p-4">
        <h2 className="text-lg font-bold mb-4">Shopping Cart</h2>

        {cart.length === 0 ? (
          <p className="text-gray-500 text-center">Your cart is empty</p>
        ) : (
          <>
            {/* Products */}
            <div className="max-h-64 overflow-y-auto space-y-4">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between"
                >
                  {/* Product Info (Clickable) */}
                  <div
                    onClick={() => router.push(`/product/${item.id}`)}
                    className="flex items-center space-x-3 cursor-pointer hover:opacity-80 transition"
                  >
                    <div className="relative w-12 h-12">
                      <Image
                        src={item.image}
                        alt={item.name}
                        fill
                        className="object-cover rounded"
                      />
                    </div>
                    <div>
                      <p className="text-sm font-medium">{item.name}</p>
                      <p className="text-xs text-gray-500">
                        ${item.price} x {item.quantity}
                      </p>
                    </div>
                  </div>

                  {/* Quantity & Remove */}
                  <div className="flex items-center space-x-2">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Minus size={14} />
                    </button>
                    <button
                      onClick={() => addToCart({ ...item, quantity: 1 })}
                      className="p-1 border rounded hover:bg-gray-100"
                    >
                      <Plus size={14} />
                    </button>
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="p-1 border rounded hover:bg-red-100 text-red-500"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Total & Checkout */}
            <div className="mt-4 border-t pt-4">
              <p className="text-sm font-semibold">
                Total: ${totalPrice.toFixed(2)}
              </p>
              <button
                onClick={() => router.push("/checkout")}
                className="mt-2 w-full bg-[#B88E2F] text-white py-2 rounded hover:bg-[#a77c28] transition"
              >
                Go to Payment
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
