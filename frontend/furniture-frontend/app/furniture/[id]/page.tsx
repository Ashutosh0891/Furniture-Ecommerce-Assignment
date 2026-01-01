"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import api from "@/lib/api";
import ImageModal from "@/components/ImageModal";
import ReviewsSection from "@/components/ReviewSection";
import { useAuth } from "@/context/AuthContext";

export default function FurnitureDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();

  const [furniture, setFurniture] = useState<any>(null);
  const [quantity, setQuantity] = useState(1);
  const [showImage, setShowImage] = useState(false);
  const [loading, setLoading] = useState(true);
  const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  useEffect(() => {
    if (!id) return;

    api
      .get(`/furniture/${id}`)
      .then((res) => setFurniture(res.data))
      .finally(() => setLoading(false));
  }, [id]);

  const increaseQty = () => setQuantity((q) => q + 1);
  const decreaseQty = () => setQuantity((q) => (q > 1 ? q - 1 : 1));

  const addToCart = async () => {
    if (!user) {
      window.location.href = "/login";
      return;
    }

    await api.post("/cart/add", {
      furnitureId: furniture.id,
      quantity,
    });

    alert("Added to cart");
  };

  if (loading) return <p className="p-6">Loading...</p>;
  if (!furniture) return <p className="p-6">Furniture not found</p>;

  return (
    <div className="p-6 space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        <div className="w-full h-[420px] border bg-gray-50 flex items-center justify-center">
          <img
            src={`${IMAGE_BASE_URL}/furnitures/${furniture.imageUrl}`}
            alt={furniture.name}
            className="max-h-full max-w-full object-contain cursor-pointer"
            onClick={() => setShowImage(true)}
          />
        </div>

        <div className="space-y-5">
          <h1 className="text-2xl font-bold">{furniture.name}</h1>

          <p className="text-gray-700">{furniture.description}</p>

          <p className="text-xl font-semibold">₹{furniture.price}</p>

          <div className="text-sm text-gray-600 space-y-1">
            <p>Height: {furniture.height} cm</p>
            <p>Width: {furniture.width} cm</p>
            <p>Depth: {furniture.depth} cm</p>
          </div>

          <div className="flex items-center gap-4">
            <span className="font-medium">Qty:</span>

            <div className="flex items-center border">
              <button onClick={decreaseQty} className="px-3 py-1 border-r">
                −
              </button>

              <span className="px-4">{quantity}</span>

              <button onClick={increaseQty} className="px-3 py-1 border-l">
                +
              </button>
            </div>
          </div>

          <button
            onClick={addToCart}
            className="bg-black text-white px-6 py-2 w-fit"
          >
            Add to Cart
          </button>
        </div>
      </div>

      <ReviewsSection furnitureId={furniture.id} />
    </div>
  );
}
