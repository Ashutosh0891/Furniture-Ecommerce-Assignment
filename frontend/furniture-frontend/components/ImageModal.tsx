"use client";

type Props = {
  item: {
    name: string;
    imageUrl: string;
    height: number;
    width: number;
    depth: number;
  };
  onClose: () => void;
};
const IMAGE_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;
export default function ImageModal({ item, onClose }: Props) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50">
      <div className="relative bg-white p-6 max-w-3xl w-full rounded-lg shadow-lg">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 w-9 h-9 flex items-center justify-center 
                     bg-black text-white text-lg font-bold rounded-full
                     hover:bg-gray-800 transition"
          aria-label="Close"
        >
          ✕
        </button>

        <img
          src={`${IMAGE_BASE_URL}/furnitures/${item.imageUrl}`}
          alt={item.name}
          className="max-h-[70vh] mx-auto object-contain"
        />

        <div className="mt-5 grid grid-cols-3 gap-4 text-center border-t pt-4">
          <div>
            <p className="text-gray-700 font-semibold">Height</p>
            <p className="text-base font-bold text-gray-900">
              {item.height} cm
            </p>
          </div>

          <div>
            <p className="text-gray-700 font-semibold">Width</p>
            <p className="text-base font-bold text-gray-900">{item.width} cm</p>
          </div>

          <div>
            <p className="text-gray-700 font-semibold">Depth</p>
            <p className="text-base font-bold text-gray-900">{item.depth} cm</p>
          </div>
        </div>
      </div>
    </div>
  );
}
