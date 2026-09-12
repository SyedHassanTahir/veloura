"use client";

import Link from "next/link";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function OrderActions({
  id,
}: {
  id: string;
}) {

  const router = useRouter();

  const [showModal, setShowModal] = useState(false);
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);


  async function cancelOrder() {

    setLoading(true);


    const res = await fetch(
      `/api/orders/${id}`,
      {
        method: "PATCH",
        headers:{
          "Content-Type":"application/json",
        },
        body: JSON.stringify({
          action:"cancel",
        }),
      }
    );


    const data = await res.json();


    setLoading(false);


    if(!res.ok){

      setMessage(
        data.error || "Something went wrong"
      );

      return;

    }


    setShowModal(false);


    setMessage(
      "Your order has been cancelled successfully."
    );


    router.refresh();

  }



  return (

    <>


    <div
      className="
      mt-8
      flex
      flex-col
      gap-3
      sm:flex-row
      "
    >


      <Link

        href={`/account/orders/${id}/edit`}

        className="
        flex-1
        rounded-xl
        bg-black
        py-3
        text-center
        font-semibold
        !text-white
        transition
        hover:bg-[#C8A45D]
        "

      >

        Edit Delivery

      </Link>



      <button

        onClick={() => setShowModal(true)}

        className="
        flex-1
        rounded-xl
        border
        border-red-300
        py-3
        font-semibold
        text-red-600
        transition
        hover:bg-red-50
        "

      >

        Cancel Order

      </button>


    </div>





    {
      showModal && (

        <div
          className="
          fixed
          inset-0
          z-50
          flex
          items-center
          justify-center
          bg-black/40
          px-6
          "
        >


          <div
            className="
            w-full
            max-w-md
            rounded-3xl
            bg-white
            p-8
            shadow-xl
            "
          >


            <h2
              className="
              text-2xl
              font-bold
              text-gray-900
              "
            >

              Cancel Order?

            </h2>



            <p
              className="
              mt-3
              text-gray-500
              "
            >

              Are you sure you want to cancel this order?
              This action cannot be undone.

            </p>



            <div
              className="
              mt-8
              flex
              gap-3
              "
            >


              <button

                onClick={() => setShowModal(false)}

                className="
                flex-1
                rounded-xl
                border
                py-3
                font-semibold
                "

              >

                Keep Order

              </button>




              <button

                onClick={cancelOrder}

                disabled={loading}

                className="
                flex-1
                rounded-xl
                bg-red-600
                py-3
                font-semibold
                !text-white
                disabled:opacity-50
                "

              >

                {
                  loading
                  ?
                  "Cancelling..."
                  :
                  "Yes, Cancel"
                }

              </button>


            </div>


          </div>


        </div>

      )
    }





    {
      message && (

        <div
          className="
          fixed
          bottom-6
          right-6
          rounded-xl
          bg-black
          px-6
          py-4
          !text-white
          shadow-lg
          "
        >

          {message}

        </div>

      )
    }



    </>

  );

}