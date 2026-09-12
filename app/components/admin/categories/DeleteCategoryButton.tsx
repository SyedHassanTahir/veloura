"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";


export default function DeleteCategoryButton({
  id,
}: {
  id: string;
}) {

  const router = useRouter();

  const [loading, setLoading] = useState(false);



  async function removeCategory() {


    const confirmRemove = confirm(
      "Are you sure you want to remove this category?"
    );


    if (!confirmRemove) return;



    try {


      setLoading(true);



      const response = await fetch(
        `/api/admin/categories/${id}`,
        {
          method: "DELETE",
        }
      );



      if (!response.ok) {

        alert(
          "Failed to remove category"
        );

        return;

      }



      router.refresh();



    } catch(error) {


      console.log(error);

      alert(
        "Something went wrong"
      );


    } finally {


      setLoading(false);


    }

  }





  return (

    <button

      onClick={removeCategory}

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
      "

    >

      {
        loading
        ? "Removing..."
        : "Remove"
      }


    </button>

  );

}