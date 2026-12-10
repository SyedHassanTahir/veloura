import { Suspense } from "react";
import ShopContent from "./ShopContent";

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div
          role="status"
          className="min-h-screen bg-[#FAF7F2] px-6 pt-32 text-center text-sm text-[#70695c]"
        >
          Loading gifts...
        </div>
      }
    >
      <ShopContent />
    </Suspense>
  );
}
