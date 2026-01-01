"use client";

import Protected from "@/components/Protected";
import api from "@/lib/api";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function CheckoutPage() {
  const router = useRouter();
  const [placingOrder, setPlacingOrder] = useState(false);

  const placeOrder = async () => {
    try {
      setPlacingOrder(true);
      await api.post("/orders");
      router.push("/success");
    } finally {
      setPlacingOrder(false);
    }
  };

  return (
    <Protected>
      <div className="p-6 max-w-lg mx-auto">
        <h1 className="text-xl font-bold mb-4">Order Summary</h1>

        <p className="mb-6 text-gray-600">
          Review your order and confirm. (Payment skipped as per assignment)
        </p>

        <button
          className="bg-black text-white w-full py-3"
          onClick={placeOrder}
          disabled={placingOrder}
        >
          {placingOrder ? "Placing Order..." : "Place Order"}
        </button>
      </div>
    </Protected>
  );
}
