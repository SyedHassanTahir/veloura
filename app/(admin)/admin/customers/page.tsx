import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function CustomersPage() {
  const customers = await prisma.user.findMany({
    where: {
      role: "CUSTOMER",
    },

    orderBy: {
      createdAt: "desc",
    },

    include: {
      _count: {
        select: {
          orders: true,
        },
      },
    },
  });

  return (
    <div className="space-y-8">
      {/* Header */}

      <div>
        <h1 className="text-3xl font-bold">
          Customers
        </h1>

        <p className="mt-2 text-gray-500">
          Manage Royal Zahra customers
        </p>
      </div>

      {/* Table */}

      <div className="overflow-hidden rounded-2xl border bg-white">
        <table className="w-full table-fixed">
          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="px-6 py-4">
                Customer
              </th>

              <th className="px-6 py-4">
                Phone
              </th>

              <th className="px-6 py-4">
                Orders
              </th>

              <th className="px-6 py-4">
                Joined
              </th>

              <th className="px-6 py-4">
                Action
              </th>
            </tr>
          </thead>

          <tbody>
            {customers.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-gray-500"
                >
                  No customers found.
                </td>
              </tr>
            ) : (
              customers.map((customer) => (
                <tr
                  key={customer.id}
                  className="border-t"
                >
                  {/* Customer */}

                  <td className="px-6 py-4">
                    <p className="font-medium">
                      {customer.fullName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {customer.email}
                    </p>
                  </td>

                  {/* Phone */}

                  <td className="px-6 py-4">
                    {customer.phone ?? "No phone"}
                  </td>

                  {/* Orders */}

                  <td className="px-6 py-4">
                    {customer._count.orders}
                  </td>

                  {/* Joined */}

                  <td className="px-6 py-4">
                    {new Date(customer.createdAt).toLocaleDateString()}
                  </td>

                  {/* Action */}

                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/customers/${customer.id}`}
                      className="
                        rounded-lg
                        border
                        px-4
                        py-2
                        text-sm
                        font-medium
                        hover:bg-gray-100
                      "
                    >
                      View
                    </Link>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}