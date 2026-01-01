"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import Protected from "@/components/Protected";
import { useRouter } from "next/navigation";

type CartItem = {
  id: number;
  quantity: number;
  furniture: {
    id: number;
    name: string;
    price: number;
  };
};

export default function CartPage() {
  const router = useRouter();
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchCart = async () => {
    const res = await api.get("/cart");
    setCartItems(res.data);
    setLoading(false);
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQuantity = async (itemId: number, quantity: number) => {
    if (quantity < 1) return;

    await api.patch(`/cart/item/${itemId}`, {
      quantity,
    });

    fetchCart();
  };

  const removeItem = async (itemId: number) => {
    await api.delete(`/cart/item/${itemId}`);
    fetchCart();
  };

  const clearCart = async () => {
    await api.delete("/cart/clear");
    setCartItems([]);
  };

  const totalAmount = cartItems.reduce(
    (sum, item) => sum + item.quantity * item.furniture.price,
    0
  );

  if (loading) return <p className="p-6">Loading cart...</p>;

  return (
    <Protected>
      <div className="p-6 space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Your Cart</h1>

          {cartItems.length > 0 && (
            <button onClick={clearCart} className="text-red-600 underline">
              Clear Cart
            </button>
          )}
        </div>

        {cartItems.length === 0 ? (
          <p>Your cart is empty.</p>
        ) : (
          <>
            {cartItems.map((item) => (
              <div
                key={item.id}
                className="flex justify-between items-center border p-4"
              >
                <div>
                  <p className="font-semibold">{item.furniture.name}</p>

                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => updateQuantity(item.id, item.quantity - 1)}
                      className="px-2 border"
                    >
                      −
                    </button>

                    <span>{item.quantity}</span>

                    <button
                      onClick={() => updateQuantity(item.id, item.quantity + 1)}
                      className="px-2 border"
                    >
                      +
                    </button>
                  </div>
                </div>

                <div className="text-right">
                  <p className="font-semibold">
                    ₹{item.quantity * item.furniture.price}
                  </p>

                  <button
                    onClick={() => removeItem(item.id)}
                    className="text-red-600 text-sm underline"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}

            <div className="flex justify-between font-bold">
              <span>Total</span>
              <span>₹{totalAmount}</span>
            </div>

            <div className="flex justify-end">
              <button
                className="bg-black text-white px-6 py-2"
                onClick={() => router.push("/checkout")}
              >
                Proceed to Checkout
              </button>
            </div>
          </>
        )}
      </div>
    </Protected>
  );
}
