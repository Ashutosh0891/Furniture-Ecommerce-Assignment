"use client";

import { useEffect, useState } from "react";
import api from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

type Review = {
  id: number;
  rating: number;
  description: string;
  user: {
    id: number;
    name: string;
  };
};

export default function ReviewsSection({
  furnitureId,
}: {
  furnitureId: number;
}) {
  const { user } = useAuth();

  const [reviews, setReviews] = useState<Review[]>([]);
  const [userReview, setUserReview] = useState<Review | null>(null);
  const [showForm, setShowForm] = useState(false);

  const [rating, setRating] = useState(5);
  const [description, setDescription] = useState("");

  const fetchReviews = async () => {
    const res = await api.get(`/reviews/furniture/${furnitureId}`);
    const data: Review[] = res.data;

    setReviews(data);

    if (user) {
      const myReview = data.find((r) => r.user.id === user.id) || null;
      setUserReview(myReview);

      if (myReview) {
        setRating(myReview.rating);
        setDescription(myReview.description);
      }
    }
  };

  useEffect(() => {
    fetchReviews();
  }, [user]);

  const submitReview = async () => {
    if (!user) return;

    if (userReview) {
      await api.put(`/reviews/${userReview.id}`, {
        rating,
        description,
      });
    } else {
      await api.post("/reviews", {
        furnitureId,
        rating,
        description,
      });
    }

    setShowForm(false);
    fetchReviews();
  };

  const deleteReview = async () => {
    if (!userReview) return;

    await api.delete(`/reviews/${userReview.id}`);
    setUserReview(null);
    setShowForm(false);
    fetchReviews();
  };

  return (
    <section className="mt-12">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-bold">Reviews</h2>

        {user && (
          <button
            onClick={() => setShowForm((v) => !v)}
            className="text-sm underline"
          >
            {showForm
              ? "Cancel"
              : userReview
              ? "Edit your review"
              : "Add review"}
          </button>
        )}
      </div>

      <div className="space-y-4">
        {reviews.length === 0 && (
          <p className="text-gray-500">No reviews yet.</p>
        )}

        {reviews.map((review) => (
          <div key={review.id} className="border p-4 rounded">
            <div className="flex justify-between items-center">
              <span className="font-semibold">{review.user.name}</span>
              <span>⭐ {review.rating}/5</span>
            </div>

            <p className="mt-2">{review.description}</p>

            {user && review.user.id === user.id && (
              <button
                onClick={() => setShowForm(true)}
                className="text-sm underline mt-2"
              >
                Edit
              </button>
            )}
          </div>
        ))}
      </div>

      {showForm && user && (
        <div className="mt-8 border-t pt-6">
          <h3 className="font-semibold mb-2">
            {userReview ? "Update your review" : "Add a review"}
          </h3>

          <select
            className="border p-2 mb-2"
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
          >
            {[5, 4, 3, 2, 1].map((v) => (
              <option key={v} value={v}>
                {v} Star{v > 1 && "s"}
              </option>
            ))}
          </select>

          <textarea
            className="border w-full p-2 mt-2"
            placeholder="Write your review..."
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />

          <div className="flex gap-3 mt-3">
            <button
              onClick={submitReview}
              className="bg-black text-white px-4 py-2"
            >
              {userReview ? "Update" : "Submit"}
            </button>

            {userReview && (
              <button onClick={deleteReview} className="border px-4 py-2">
                Delete
              </button>
            )}
          </div>
        </div>
      )}

      {!user && (
        <p className="mt-4 text-sm text-gray-500">Login to add a review.</p>
      )}
    </section>
  );
}
