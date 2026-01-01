export default function SuccessPage() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="text-center space-y-3">
        <h1 className="text-2xl font-bold">Order Successful 🎉</h1>

        <p className="text-gray-600">
          Your order has been placed successfully.
        </p>

        <a href="/" className="inline-block mt-4 underline">
          Continue Shopping
        </a>
      </div>
    </div>
  );
}
