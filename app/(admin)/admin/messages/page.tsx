import Link from "next/link";
import { prisma } from "@/lib/prisma";

export default async function MessagesPage() {
  const messages = await prisma.contactMessage.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold">
          Messages
        </h1>

        <p className="mt-2 text-gray-500">
          Manage customer contact messages
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border bg-white">
        <table className="w-full">
          <thead className="bg-gray-100">
            <tr className="text-left">
              <th className="px-6 py-4">Customer</th>
              <th className="px-6 py-4">Subject</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Date</th>
              <th className="px-6 py-4">Action</th>
            </tr>
          </thead>

          <tbody>
            {messages.length === 0 ? (
              <tr>
                <td
                  colSpan={5}
                  className="py-10 text-center text-gray-500"
                >
                  No messages found.
                </td>
              </tr>
            ) : (
              messages.map((message) => (
                <tr
                  key={message.id}
                  className="border-t"
                >
                  <td className="px-6 py-4">
                    <p className="font-medium">
                      {message.fullName}
                    </p>

                    <p className="text-sm text-gray-500">
                      {message.email}
                    </p>
                  </td>

                  <td className="px-6 py-4">
                    {message.subject}
                  </td>

                  <td className="px-6 py-4">
                    {message.isRead ? (
                      <span className="rounded-full bg-green-100 px-3 py-1 text-sm text-green-700">
                        Read
                      </span>
                    ) : (
                      <span className="rounded-full bg-red-100 px-3 py-1 text-sm text-red-700">
                        Unread
                      </span>
                    )}
                  </td>

                  <td className="px-6 py-4">
                    {message.createdAt.toLocaleDateString()}
                  </td>

                  <td className="px-6 py-4">
                    <Link
                      href={`/admin/messages/${message.id}`}
                      className="rounded-lg border px-4 py-2 hover:bg-gray-100"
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