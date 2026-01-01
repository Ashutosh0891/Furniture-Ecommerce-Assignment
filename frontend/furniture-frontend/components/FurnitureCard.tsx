"use client";

import { useRouter } from "next/navigation";

type Props = {
  item: any;
  onImageHover: () => void;
};

const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export default function FurnitureCard({ item, onImageHover }: Props) {
  const router = useRouter();

  return (
    <div
      className="border p-3 cursor-pointer"
      onClick={() => router.push(`/furniture/${item.id}`)}
    >
      <div className="h-[200px] bg-gray-50 flex items-center justify-center">
        <img
          src={`${IMAGE_BASE_URL}/furnitures/${item.imageUrl}`}
          alt={item.name}
          className="max-h-full object-contain"
          onMouseEnter={(e) => {
            e.stopPropagation();
            onImageHover();
          }}
        />
      </div>

      <p className="mt-2 font-semibold">{item.name}</p>
      <p>₹{item.price}</p>
    </div>
  );
}
