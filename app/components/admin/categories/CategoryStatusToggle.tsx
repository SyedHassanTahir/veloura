"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";


export default function CategoryStatusToggle({
  id,
  status,
}: {
  id: string;
  status: boolean;
}) {

  const router = useRouter();

  const [loading, setLoading] = useState(false);



  async function toggleStatus() {

    try {

      setLoading(true);


      const response = await fetch(
        `/api/admin/categories/${id}`,
        {
          method: "PATCH",

          headers: {
            "Content-Type": "application/json",
          },

          body: JSON.stringify({
            isActive: !status,
          }),
        }
      );


      if (!response.ok) {
        alert("Failed to update status");
        return;
      }


      router.refresh();


    } finally {

      setLoading(false);

    }

  }



  return (

    <button

      onClick={toggleStatus}

      disabled={loading}

      className={`
        rounded-full
        px-3
        py-1
        text-sm
        ${
          status
          ? "bg-green-100 text-green-700"
          : "bg-red-100 text-red-700"
        }
      `}

    >

      {
        loading
        ? "Updating..."
        : status
        ? "Active"
        : "Inactive"
      }


    </button>

  );

}