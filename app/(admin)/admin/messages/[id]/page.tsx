import { prisma } from "@/lib/prisma";
import { notFound } from "next/navigation";
import ReplyMessage from "@/app/components/admin/messages/ReplyMessage";
export default async function MessageDetailsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const message = await prisma.contactMessage.findUnique({
    where: {
      id,
    },
  });

  if (!message) {
    notFound();
  }

  // Mark as read automatically
  if (!message.isRead) {
    await prisma.contactMessage.update({
      where: {
        id,
      },
      data: {
        isRead: true,
      },
    });

    message.isRead = true;
  }

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">
        Customer Message
      </h1>

      {/* Customer */}

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Customer Information
        </h2>

        <p>
          <strong>Name:</strong> {message.fullName}
        </p>

        <p>
          <strong>Email:</strong> {message.email}
        </p>

        <p>
          <strong>Phone:</strong> {message.phone || "No phone"}
        </p>

        <p>
          <strong>Date:</strong>{" "}
          {new Date(message.createdAt).toLocaleString()}
        </p>
      </div>

      {/* Subject */}

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Subject
        </h2>

        <p>{message.subject}</p>
      </div>

      {/* Message */}

      <div className="rounded-2xl border bg-white p-6">
        <h2 className="mb-4 text-xl font-semibold">
          Customer Message
        </h2>

        <div className="rounded-xl bg-gray-50 p-5 whitespace-pre-wrap">
          {message.message}
        </div>
      </div>

      {/* Reply */}

     <div className="rounded-2xl border bg-white p-6">

  <h2 className="mb-4 text-xl font-semibold">
    Reply to Customer
  </h2>

  <ReplyMessage
    id={message.id}
    currentReply={message.reply}
  />

  {message.reply && (
    <div className="mt-8 rounded-xl bg-green-50 p-5">

      <h3 className="font-semibold mb-2">
        Current Reply
      </h3>

      <p className="whitespace-pre-wrap">
        {message.reply}
      </p>

      {message.repliedAt && (
        <p className="mt-4 text-sm text-gray-500">
          Sent on{" "}
          {new Date(message.repliedAt).toLocaleString()}
        </p>
      )}

    </div>
  )}

</div>
</div>
  );
}