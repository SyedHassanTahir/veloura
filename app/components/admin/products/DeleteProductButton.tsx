"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";

export default function DeleteProductButton({
  id,
}: {
  id: string;
}) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  async function deleteProduct() {
    const confirmDelete = confirm(
      "Are you sure you want to delete this product?"
    );

    if (!confirmDelete) return;

    try {
      setLoading(true);

      const res = await fetch(
        `/api/admin/products/${id}`,
        {
          method: "DELETE",
        }
      );

      if (!res.ok) {
        alert("Failed to delete product");
        return;
      }

      router.refresh();
    } finally {
      setLoading(false);
    }
  }

  return (
    <button
      onClick={deleteProduct}
      disabled={loading}
      className="
      rounded-lg
      border
      border-red-500
      px-3
      py-1
      text-sm
      text-red-600
      hover:bg-red-50
      transition
      "
    >
      {loading ? "Deleting..." : "Delete"}
    </button>
  );
}