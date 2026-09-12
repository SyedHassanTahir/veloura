import Link from "next/link";

export default function OrderSuccessPage() {
  return (
    <main className="mx-auto flex min-h-[70vh] max-w-3xl flex-col items-center justify-center px-6 pt-32 pb-20 text-center">

      <div className="rounded-full bg-green-100 p-6 text-5xl">
        ✅
      </div>

      <h1 className="mt-8 text-4xl font-bold">
        Order Placed Successfully!
      </h1>

      <p className="mt-5 text-gray-500">
        Thank you for shopping with Royal-e-Zahra.
        <br />
        Your order has been received successfully.
      </p>

      <Link
        href="/shop"
        className="mt-10 rounded-full bg-black px-8 py-4 font-semibold !text-white transition hover:bg-[#C8A45D]"
      >
        Continue Shopping
      </Link>

    </main>
  );
}