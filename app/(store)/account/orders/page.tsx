import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

function getOrderStatusColor(status: string) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-700";

    case "PROCESSING":
      return "bg-blue-100 text-blue-700";

    case "SHIPPED":
      return "bg-purple-100 text-purple-700";

    case "DELIVERED":
      return "bg-green-100 text-green-700";

    case "CANCELLED":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

function getPaymentStatusColor(status: string) {
  switch (status) {
    case "PENDING":
      return "bg-yellow-100 text-yellow-700";

    case "VERIFIED":
      return "bg-green-100 text-green-700";

    case "REJECTED":
      return "bg-red-100 text-red-700";

    default:
      return "bg-gray-100 text-gray-700";
  }
}

export default async function MyOrdersPage() {
  const session = await auth();

  if (!session?.user?.email) {
    redirect("/login");
  }

  const user = await prisma.user.findUnique({
    where: {
      email: session.user.email,
    },
  });

  if (!user) {
    redirect("/login");
  }

  const orders = await prisma.order.findMany({
    where: {
      userId: user.id,
    },
    include: {
      orderItems: true,
    },
    orderBy: {
      createdAt: "desc",
    },
  });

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
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-2 text-4xl font-bold text-gray-900">
          My Orders
        </h1>

        <p className="mb-10 text-gray-500">
          Track your orders, payment status and delivery progress.
        </p>

        {orders.length === 0 && (
          <div className="rounded-3xl bg-white p-12 text-center shadow-sm">
            <h2 className="text-2xl font-semibold">
              No Orders Yet
            </h2>

            <p className="mt-3 text-gray-500">
              Looks like you haven't placed an order yet.
            </p>

            <Link
              href="/shop"
              className="
              mt-8
              inline-flex
              rounded-xl
              bg-black
              px-6
              py-3
              font-semibold
              !text-white
              hover:bg-[#C8A45D]
              "
            >
              Start Shopping
            </Link>
          </div>
        )}

        <div className="space-y-8">
          {orders.map((order) => (
            <div
              key={order.id}
              className="
              rounded-3xl
              border
              border-gray-100
              bg-white
              p-8
              shadow-sm
              "
            >
              {/* Header */}

              <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">

                <div>

                  <h2 className="text-xl font-bold">
                    Order #{order.id.slice(0, 8).toUpperCase()}
                  </h2>

                  <p className="mt-2 text-sm text-gray-500">
                    Placed on{" "}
                    {new Date(order.createdAt).toLocaleDateString("en-PK", {
                      day: "numeric",
                      month: "long",
                      year: "numeric",
                    })}
                  </p>

                </div>

                <div className="text-right">

                  <p className="text-sm text-gray-500">
                    Total Amount
                  </p>

                  <p className="mt-1 text-2xl font-bold text-[#C8A45D]">
                    PKR {order.total.toLocaleString()}
                  </p>

                </div>

              </div>

              {/* Payment & Order Status */}

              <div className="mt-8 grid gap-6 rounded-2xl bg-[#F8F6F2] p-6 md:grid-cols-3">

                <div>

                  <p className="text-sm text-gray-500">
                    Payment Method
                  </p>

                  <p className="mt-2 font-semibold">
                    {order.paymentMethod?.replace("_", " ") || "Not Selected"}
                  </p>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Payment Status
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${getPaymentStatusColor(order.paymentStatus)}`}
                  >
                    {order.paymentStatus}
                  </span>

                </div>

                <div>

                  <p className="text-sm text-gray-500">
                    Order Status
                  </p>

                  <span
                    className={`mt-2 inline-block rounded-full px-3 py-1 text-sm font-medium ${getOrderStatusColor(order.status)}`}
                  >
                    {order.status}
                  </span>

                </div>

              </div>

              {/* Products */}

              <div className="mt-8 space-y-5">

                {order.orderItems.map((item) => (

                  <div
                    key={item.id}
                    className="flex items-center gap-5 rounded-2xl border border-gray-100 p-4"
                  >

                    <Image
                      src={item.image || "/images/gifts/gift-box-editorial.jpg"}
                      alt={item.productName}
                      width={96}
                      height={96}
                      sizes="96px"
                      className="h-24 w-24 rounded-xl border object-cover"
                    />

                    <div className="flex-1">

                      <h3 className="font-semibold text-gray-900">
                        {item.productName}
                      </h3>

                      <p className="mt-2 text-sm text-gray-500">
                        Quantity: {item.quantity}
                      </p>

                    </div>

                    <div className="text-right">

                      <p className="font-bold">
                        PKR {item.price.toLocaleString()}
                      </p>

                    </div>

                  </div>

                ))}

              </div>

              {/* Footer */}

              <div className="mt-8 flex flex-col gap-5 border-t pt-6 md:flex-row md:items-center md:justify-between">

                <div>

                  <p className="text-sm text-gray-500">
                    Transaction ID
                  </p>

                  <p className="font-medium">
                    {order.transactionId || "Not Available"}
                  </p>

                </div>
                {order.paymentProof && (
                  <div className="mt-5">

                    <p className="text-sm text-gray-500">
                      Payment Screenshot
                    </p>

                    <Image
                      src={order.paymentProof}
                      alt="Payment Proof"
                      width={160}
                      height={160}
                      sizes="160px"
                      className="
      mt-3
      h-40
      w-40
      rounded-xl
      border
      object-cover
      "
                    />

                  </div>
                )}

                <Link
                  href={`/account/orders/${order.id}`}
                  className="
                  rounded-xl
                  bg-black
                  px-6
                  py-3
                  text-center
                  font-semibold
                  !text-white
                  transition
                  hover:bg-[#C8A45D]
                  "
                >
                  View Order
                </Link>

              </div>

            </div>

          ))}

        </div>

      </div>

    </main>

  );
}