import { NextRequest, NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { OrderStatus } from "@prisma/client";

export async function PATCH(
  req: NextRequest,
  {
    params,
  }: {
    params: Promise<{ id: string }>;
  }
) {
  const session = await auth();

  if (!session?.user?.email) {
    return NextResponse.json(
      { error: "Unauthorized" },
      { status: 401 }
    );
  }

  const { id } = await params;

  const order = await prisma.order.findUnique({
    where: {
      id,
    },
  });

  if (!order) {
    return NextResponse.json(
      { error: "Order not found" },
      { status: 404 }
    );
  }

  if (
    order.status === OrderStatus.SHIPPED ||
    order.status === OrderStatus.DELIVERED ||
    order.status === OrderStatus.CANCELLED
  ) {
    return NextResponse.json(
      {
        error:
          "This order can no longer be cancelled.",
      },
      { status: 400 }
    );
  }

  const updatedOrder = await prisma.order.update({
    where: {
      id,
    },
    data: {
      status: OrderStatus.CANCELLED,
    },
  });

  return NextResponse.json(updatedOrder);
}