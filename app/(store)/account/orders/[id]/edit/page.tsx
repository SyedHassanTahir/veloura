import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { redirect } from "next/navigation";
import EditOrderForm from "./EditOrderForm";

export default async function EditOrderPage({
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
  });

  if (!order) {
    redirect("/account/orders");
  }

  if (order.status !== "PENDING") {
    redirect(`/account/orders/${order.id}`);
  }

  return (
    <main className="min-h-screen bg-[#faf9f7] px-6 pt-32 pb-16">
      <div className="mx-auto max-w-2xl">

        <h1 className="text-4xl font-bold">
          Edit Delivery
        </h1>

        <p className="mt-2 text-gray-500">
          Update your delivery information before your order is shipped.
        </p>

        <EditOrderForm order={order} />

      </div>
    </main>
  );
}