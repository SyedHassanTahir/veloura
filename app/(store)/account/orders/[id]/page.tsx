import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import OrderActions from "./OrderActions";


export default async function OrderDetailsPage({
  params,
}: {
  params: Promise<{
    id: string;
  }>;
}) {


  const session = await auth();


  if (!session?.user?.email) {
    redirect("/login");
  }


  const { id } = await params;



  const order = await prisma.order.findUnique({

    where: {
      id,
    },

    include: {
      orderItems: true,
    },

  });



  if (!order) {
    redirect("/account/orders");
  }



  return (

    <main
      className="
      min-h-screen
      bg-[#faf9f7]
      px-6
      pt-32
      pb-16
      "
    >


      <div
        className="
        mx-auto
        max-w-4xl
        "
      >


        <h1
          className="
          text-3xl
          font-bold
          "
        >
          Order Details
        </h1>




        <div
          className="
          mt-8
          rounded-3xl
          bg-white
          p-8
          shadow-sm
          "
        >



          {/* Order Header */}

          <div className="flex justify-between">


            <div>

              <p className="font-semibold">

                Order #{order.id.slice(0,8)}

              </p>


              <p className="text-sm text-gray-500">

                {new Date(
                  order.createdAt
                ).toLocaleDateString()}

              </p>

            </div>




            <div>

              <span
                className={`
                rounded-full
                px-3
                py-1
                text-sm

                ${
                  order.status === "CANCELLED"
                  ?
                  "bg-red-100 text-red-600"

                  :

                  order.status === "DELIVERED"
                  ?
                  "bg-green-100 text-green-600"

                  :

                  "bg-yellow-100 text-yellow-700"
                }
                `}
              >

                {order.status}

              </span>


            </div>


          </div>





          <hr className="my-6"/>





          {/* Delivery Information */}


          <h2 className="text-xl font-semibold">

            Delivery Information

          </h2>



          <div
            className="
            mt-4
            space-y-2
            text-gray-600
            "
          >

            <p>
              {order.customerName}
            </p>


            <p>
              {order.phone}
            </p>


            <p>
              {order.address}
            </p>


            <p>
              {order.city}
            </p>


            <p>
              {order.postalCode}
            </p>


          </div>





          {/* Actions */}

          {
            order.status === "PENDING" && (

              <OrderActions
                id={order.id}
              />

            )
          }





          <hr className="my-6"/>





          {/* Products */}


          <h2 className="text-xl font-semibold">

            Products

          </h2>




          <div className="mt-5 space-y-4">


            {
              order.orderItems.map((item)=>(


                <div
                  key={item.id}
                  className="
                  flex
                  items-center
                  gap-4
                  "
                >



                  <img

                    src={item.image}

                    alt={item.productName}

                    className="
                    h-20
                    w-20
                    rounded-xl
                    object-cover
                    "

                  />




                  <div className="flex-1">


                    <p className="font-medium">

                      {item.productName}

                    </p>



                    <p className="text-sm text-gray-500">

                      Qty: {item.quantity}

                    </p>



                  </div>





                  <p className="font-semibold">

                    PKR {item.price}

                  </p>




                </div>


              ))
            }


          </div>







          {/* Total */}


          <div
            className="
            mt-8
            border-t
            pt-5
            text-right
            "
          >

            <p className="text-xl font-bold">

              Total PKR {order.total}

            </p>


          </div>




        </div>



      </div>



    </main>

  );

}