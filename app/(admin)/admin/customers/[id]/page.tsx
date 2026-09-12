import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";

export default async function CustomerDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const customer = await prisma.user.findUnique({
    where: {
      id,
    },

    include: {
      addresses: true,

      orders: {
        orderBy: {
          createdAt: "desc",
        },
      },
    },
  });

  if (!customer) {
    notFound();
  }

  const totalSpent = customer.orders.reduce(
    (sum, order) => sum + order.total,
    0
  );

  return (
    <div className="space-y-8">

      <h1 className="text-3xl font-bold">
        Customer Details
      </h1>

      {/* Customer Info */}

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Profile
        </h2>

        <p>
          <b>Name:</b> {customer.fullName}
        </p>

        <p>
          <b>Email:</b> {customer.email}
        </p>

        <p>
          <b>Phone:</b> {customer.phone || "Not provided"}
        </p>

        <p>
          <b>Joined:</b>{" "}
          {customer.createdAt.toLocaleDateString()}
        </p>

      </div>

      {/* Statistics */}

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Statistics
        </h2>

        <p>
          <b>Total Orders:</b> {customer.orders.length}
        </p>

        <p>
          <b>Total Spent:</b> Rs {totalSpent}
        </p>

      </div>

      {/* Addresses */}

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Saved Addresses
        </h2>

        {customer.addresses.length === 0 ? (
          <p>No addresses found.</p>
        ) : (
          customer.addresses.map((address) => (
            <div
              key={address.id}
              className="mb-4 rounded-xl border p-4"
            >
              <p>{address.fullName}</p>
              <p>{address.phone}</p>
              <p>{address.address}</p>
              <p>
                {address.city}, {address.province}
              </p>
            </div>
          ))
        )}

      </div>

      {/* Orders */}

      <div className="rounded-2xl border bg-white p-6">

        <h2 className="mb-4 text-xl font-semibold">
          Order History
        </h2>

        {customer.orders.length === 0 ? (
          <p>No orders found.</p>
        ) : (
          <table className="w-full">

            <thead>

              <tr className="border-b">

                <th className="py-3 text-left">
                  Order ID
                </th>

                <th className="text-left">
                  Total
                </th>

                <th className="text-left">
                  Status
                </th>

              </tr>

            </thead>

            <tbody>

              {customer.orders.map((order) => (
                <tr
                  key={order.id}
                  className="border-b"
                >

                  <td className="py-3">
                    {order.id.slice(0, 8)}...
                  </td>

                  <td>
                    Rs {order.total}
                  </td>

                  <td>
                    {order.status}
                  </td>

                </tr>
              ))}

            </tbody>

          </table>
        )}

      </div>

    </div>
  );
}   