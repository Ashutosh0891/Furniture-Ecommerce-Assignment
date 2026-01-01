"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import FurnitureCard from "@/components/FurnitureCard";
import ImageModal from "@/components/ImageModal";

export default function HomePage() {
  const [furniture, setFurniture] = useState<any[]>([]);
  const [recommended, setRecommended] = useState<any[]>([]);
  const [previewItem, setPreviewItem] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  // 🔹 Fetch all furniture
  useEffect(() => {
    api
      .get("/furniture")
      .then((res) => setFurniture(res.data?.furnitures || []))
      .finally(() => setLoading(false));
  }, []);

  // 🔹 Fetch recommendations (BONUS)
  useEffect(() => {
    api
      .get("/orders/recommendations")
      .then((res) => {
        if (Array.isArray(res.data)) {
          setRecommended(res.data);
        }
      })
      .catch(() => {});
  }, []);

  if (loading) {
    return <p className="p-6">Loading...</p>;
  }

  return (
    <div className="p-6 space-y-10">
      {recommended.length > 0 && (
        <section>
          <h2 className="text-xl font-bold mb-4">Recommended for you</h2>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {recommended.map((item) => (
              <FurnitureCard
                key={item.id}
                item={item}
                onImageHover={() => setPreviewItem(item)}
              />
            ))}
          </div>
        </section>
      )}

      <section>
        <h1 className="text-xl font-bold mb-4">All Furnitures</h1>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {furniture.map((item) => (
            <FurnitureCard
              key={item.id}
              item={item}
              onImageHover={() => setPreviewItem(item)}
            />
          ))}
        </div>
      </section>

      {previewItem && (
        <ImageModal item={previewItem} onClose={() => setPreviewItem(null)} />
      )}
    </div>
  );
}
