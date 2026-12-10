import { PaymentMethod } from "@prisma/client";
import { NextResponse } from "next/server";
import { auth } from "@/auth";
import { prisma } from "@/lib/prisma";
import { sendEmail } from "@/lib/mail";
import {
  calculateShippingCost,
  shippingMethod,
} from "@/lib/shipping";

type JsonRecord = Record<string, unknown>;

interface CartRequestItem {
  id: string;
  quantity: number;
  giftWrapped: boolean;
  recipientName: string | null;
  recipientMessage: string | null;
}

function isRecord(value: unknown): value is JsonRecord {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

function isPaymentMethod(value: unknown): value is PaymentMethod {
  return Object.values(PaymentMethod).some((method) => method === value);
}

export async function POST(req: Request) {
  try {
    const session = await auth();

    if (!session?.user?.email) {
      return NextResponse.json(
        {
          success: false,
          message: "Please login before placing an order.",
        },
        { status: 401 }
      );
    }

    const user = await prisma.user.findUnique({
      where: { email: session.user.email },
    });

    if (!user) {
      return NextResponse.json(
        {
          success: false,
          message: "User account not found.",
        },
        { status: 401 }
      );
    }

    const body: unknown = await req.json();
    if (!isRecord(body)) {
      return NextResponse.json(
        { success: false, message: "Invalid order details." },
        { status: 400 }
      );
    }

    const {
      customerName,
      phone,
      address,
      city,
      postalCode,
      paymentMethod: requestedPaymentMethod,
      cart: requestedCart,
    } = body;

    if (
      !isNonEmptyString(customerName) ||
      !isNonEmptyString(phone) ||
      !isNonEmptyString(address) ||
      !isNonEmptyString(city) ||
      !isNonEmptyString(postalCode) ||
      !isPaymentMethod(requestedPaymentMethod) ||
      !Array.isArray(requestedCart) ||
      requestedCart.length === 0
    ) {
      return NextResponse.json(
        { success: false, message: "Missing or invalid required fields." },
        { status: 400 }
      );
    }

    const cart: CartRequestItem[] = [];
    for (const item of requestedCart) {
      if (
        !isRecord(item) ||
        !isNonEmptyString(item.id) ||
        typeof item.quantity !== "number" ||
        !Number.isSafeInteger(item.quantity) ||
        item.quantity < 1
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid cart item." },
          { status: 400 }
        );
      }

      if (
        (item.giftWrapped !== undefined &&
          typeof item.giftWrapped !== "boolean") ||
        (item.recipientName !== undefined &&
          typeof item.recipientName !== "string") ||
        (item.recipientMessage !== undefined &&
          typeof item.recipientMessage !== "string") ||
        (typeof item.recipientName === "string" &&
          item.recipientName.length > 80) ||
        (typeof item.recipientMessage === "string" &&
          item.recipientMessage.length > 400)
      ) {
        return NextResponse.json(
          { success: false, message: "Invalid gift message details." },
          { status: 400 }
        );
      }

      cart.push({
        id: item.id,
        quantity: item.quantity,
        giftWrapped: item.giftWrapped === true,
        recipientName:
          typeof item.recipientName === "string"
            ? item.recipientName.trim() || null
            : null,
        recipientMessage:
          typeof item.recipientMessage === "string"
            ? item.recipientMessage.trim() || null
            : null,
      });
    }

    const isCashOnDelivery =
      requestedPaymentMethod === PaymentMethod.COD;
    const transactionId = body.transactionId;
    const paymentProof = body.paymentProof;
    const validatedTransactionId = isNonEmptyString(transactionId)
      ? transactionId.trim()
      : null;
    const validatedPaymentProof = isNonEmptyString(paymentProof)
      ? paymentProof
      : null;

    if (
      !isCashOnDelivery &&
      (!validatedTransactionId || !validatedPaymentProof)
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Transaction ID and payment screenshot are required.",
        },
        { status: 400 }
      );
    }

    const products = await prisma.product.findMany({
      where: {
        id: { in: cart.map((item) => item.id) },
        isActive: true,
      },
      include: {
        images: { take: 1 },
      },
    });
    const productsById = new Map(
      products.map((product) => [product.id, product])
    );

    if (cart.some((item) => !productsById.has(item.id))) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more products are unavailable.",
        },
        { status: 400 }
      );
    }

    if (
      cart.some(
        (item) =>
          item.giftWrapped &&
          !productsById.get(item.id)?.giftWrapAvailable
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "Gift wrapping is not available for one or more items.",
        },
        { status: 400 }
      );
    }

    if (
      cart.some(
        (item) => {
          const product = productsById.get(item.id);
          return product !== undefined && product.stock < item.quantity;
        }
      )
    ) {
      return NextResponse.json(
        {
          success: false,
          message: "One or more gifts do not have enough stock.",
        },
        { status: 409 }
      );
    }

    const orderItems = cart.map((item) => {
      const product = productsById.get(item.id);
      if (!product) {
        throw new Error("Validated product was not found.");
      }

      return {
        productId: product.id,
        productName: product.name,
        image:
          product.images[0]?.imageUrl ?? "/images/gifts/gift-box-editorial.jpg",
        price: product.price,
        quantity: item.quantity,
        weight: product.weight,
        giftWrapped: item.giftWrapped,
        giftWrapFee: item.giftWrapped ? product.giftWrapPrice : 0,
        recipientName: item.giftWrapped ? item.recipientName : null,
        recipientMessage: item.giftWrapped ? item.recipientMessage : null,
      };
    });

    const subtotal = orderItems.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
    const totalWeight = orderItems.reduce(
      (sum, item) => sum + item.weight * item.quantity,
      0
    );
    const { shippingCost } = calculateShippingCost(
      city,
      subtotal,
      totalWeight
    );
    const giftWrapTotal = orderItems.reduce(
      (sum, item) => sum + item.giftWrapFee * item.quantity,
      0
    );
    const total = subtotal + shippingCost + giftWrapTotal;

    const order = await prisma.order.create({
      data: {
        userId: user.id,
        customerName: customerName.trim(),
        email: user.email,
        phone: phone.trim(),
        address: address.trim(),
        city: city.trim(),
        postalCode: postalCode.trim(),
        subtotal,
        shipping: shippingCost,
        shippingCost,
        shippingMethod,
        weight: totalWeight,
        giftWrapTotal,
        total,
        paymentMethod: requestedPaymentMethod,
        paymentStatus: "PENDING",
        transactionId: isCashOnDelivery ? null : validatedTransactionId,
        paymentProof: isCashOnDelivery ? null : validatedPaymentProof,
        orderItems: {
          create: orderItems.map((item) => ({
            productId: item.productId,
            productName: item.productName,
            image: item.image,
            price: item.price,
            quantity: item.quantity,
            giftWrapped: item.giftWrapped,
            giftWrapFee: item.giftWrapFee,
            recipientName: item.recipientName,
            recipientMessage: item.recipientMessage,
          })),
        },
      },
      include: {
        orderItems: true,
      },
    });

    await sendEmail({
      to: user.email,
      subject: "Your Royal Zahra Order Has Been Received 🎉",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>Thank you for your order, ${customerName}!</h2>
          <p>Your order has been successfully placed with Royal Zahra.</p>
          <h3>Order Details</h3>
          <p><strong>Order ID:</strong> ${order.id}</p>
          <p><strong>Total:</strong> PKR ${total.toLocaleString()}</p>
          <p><strong>Payment Method:</strong> ${requestedPaymentMethod}</p>
          <h3>Shipping Address</h3>
          <p>${address}<br/>${city}<br/>${phone}</p>
          <p>We will process your order soon.</p>
          <p>Royal Zahra Team</p>
        </div>
      `,
    });

    await sendEmail({
      to: "supportroyalzahra@gmail.com",
      subject: "New Order Received - Royal Zahra",
      html: `
        <div style="font-family: Arial, sans-serif;">
          <h2>New Order Received</h2>
          <h3>Customer Details</h3>
          <p>Name: ${customerName}</p>
          <p>Email: ${user.email}</p>
          <p>Phone: ${phone}</p>
          <h3>Order Details</h3>
          <p>Order ID: ${order.id}</p>
          <p>Total: PKR ${total.toLocaleString()}</p>
          <p>Payment Method: ${requestedPaymentMethod}</p>
        </div>
      `,
    });

    return NextResponse.json({
      success: true,
      order,
    });
  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        message: "Internal server error",
      },
      { status: 500 }
    );
  }
}
