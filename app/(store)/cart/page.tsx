"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";
import { calculateShippingCost } from "@/lib/shipping";

export default function CartPage() {
    const {
        cart,
        removeFromCart,
        updateCartQuantity,
        updateCartGiftDetails,
    } = useStore();

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
        0
    );
    const totalWeight = cart.reduce(
        (weight, item) => weight + (item.weight ?? 1) * item.quantity,
        0
    );
    const { freeShipping } = calculateShippingCost("", subtotal, totalWeight);
    const giftWrapTotal = cart.reduce(
        (total, item) =>
            total +
            (item.giftWrapped ? (item.giftWrapPrice ?? 0) * item.quantity : 0),
        0
    );

    if (cart.length === 0) {
        return (
            <main className="flex min-h-[70vh] items-center justify-center px-6 pt-32 pb-20">
                <div className="flex w-full max-w-xl flex-col items-center justify-center text-center">

                    <h1 className="text-4xl font-bold text-gray-900">
                        Your Cart
                    </h1>

                    <p className="mt-4 text-gray-500">
                        Your cart is currently empty.
                    </p>

                    <Link
                        href="/shop"
                        className="mt-8 inline-flex rounded-full border border-gray-300 bg-white px-8 py-4 font-semibold text-gray-700 transition hover:border-[#C8A45D] hover:bg-[#C8A45D] hover:text-white"
                    >
                        Continue Shopping
                    </Link>

                </div>
            </main>
        );
    }

    return (
        <main className="mx-auto max-w-7xl px-6 pt-32 pb-12">

            <h1 className="text-4xl font-bold text-gray-900">
                Your Cart
            </h1>

            <div className="mt-10 grid gap-10 lg:grid-cols-[1fr_380px]">

                {/* Cart Items */}
                <div className="space-y-5">

                    {cart.map((item) => (
                        <div
                            key={item.id}
                            className="flex gap-3 rounded-3xl border border-[#e7e1d5] bg-white p-3 sm:gap-5 sm:p-5"
                        >

                            {/* Image */}
                            <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-[#F8F6F2] sm:h-28 sm:w-28 sm:rounded-2xl">
                                <Image
                                    src={item.image}
                                    alt={item.name}
                                    fill
                                    sizes="112px"
                                    className="object-cover"
                                />
                            </div>

                            {/* Information */}
                            <div className="flex min-w-0 flex-1 flex-col justify-between">

                                <div>
                                    <h2 className="line-clamp-2 text-sm font-semibold text-gray-900 sm:text-base">
                                        {item.name}
                                    </h2>

                                    <p className="mt-1 font-semibold text-[#C8A45D]">
                                        PKR {item.price.toLocaleString()}
                                    </p>
                                </div>

                                {item.giftWrapAvailable && (
                                    <div className="mt-4 space-y-3">
                                        <label className="flex items-center gap-2 text-sm text-gray-700">
                                            <input
                                                type="checkbox"
                                                checked={item.giftWrapped ?? false}
                                                onChange={(event) =>
                                                    updateCartGiftDetails(item.id, {
                                                        giftWrapped: event.target.checked,
                                                        ...(!event.target.checked
                                                            ? {
                                                                  recipientName: "",
                                                                  recipientMessage: "",
                                                              }
                                                            : {}),
                                                    })
                                                }
                                                className="accent-[#9b7c2d]"
                                            />
                                            Add gift wrapping
                                            <span className="font-medium">
                                                (+ PKR {(item.giftWrapPrice ?? 0).toLocaleString()})
                                            </span>
                                        </label>

                                        {item.giftWrapped && (
                                            <div className="grid gap-2 sm:grid-cols-2">
                                                <input
                                                    value={item.recipientName ?? ""}
                                                    onChange={(event) =>
                                                        updateCartGiftDetails(item.id, {
                                                            recipientName: event.target.value,
                                                        })
                                                    }
                                                    maxLength={80}
                                                    aria-label={`Recipient name for ${item.name}`}
                                                    placeholder="Recipient name (optional)"
                                                    className="rounded-xl border border-[#e7e1d5] px-3 py-2 text-sm"
                                                />
                                                <textarea
                                                    value={item.recipientMessage ?? ""}
                                                    onChange={(event) =>
                                                        updateCartGiftDetails(item.id, {
                                                            recipientMessage: event.target.value,
                                                        })
                                                    }
                                                    maxLength={400}
                                                    aria-label={`Gift message for ${item.name}`}
                                                    placeholder="Gift message (optional)"
                                                    rows={2}
                                                    className="rounded-xl border border-[#e7e1d5] px-3 py-2 text-sm sm:col-span-2"
                                                />
                                            </div>
                                        )}
                                    </div>
                                )}

                                <div className="mt-4 flex items-center justify-between">

                                    {/* Quantity */}
                                    <div className="flex items-center overflow-hidden rounded-full border border-gray-300">

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateCartQuantity(
                                                    item.id,
                                                    item.quantity - 1
                                                )
                                            }
                                            aria-label={`Decrease ${item.name} quantity`}
                                            className="px-2 py-2 hover:bg-gray-100 sm:px-4"
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span className="min-w-8 text-center text-sm font-semibold sm:min-w-10">
                                            {item.quantity}
                                        </span>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                updateCartQuantity(
                                                    item.id,
                                                    item.quantity + 1
                                                )
                                            }
                                            aria-label={`Increase ${item.name} quantity`}
                                            className="px-2 py-2 hover:bg-gray-100 sm:px-4"
                                        >
                                            <Plus size={15} />
                                        </button>

                                    </div>

                                    {/* Remove */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeFromCart(item.id)
                                        }
                                        aria-label={`Remove ${item.name} from cart`}
                                        className="flex shrink-0 items-center gap-1 text-xs text-red-500 transition hover:text-red-700 sm:gap-2 sm:text-sm"
                                    >
                                        <Trash2 size={16} />
                                        Remove
                                    </button>

                                </div>

                            </div>

                        </div>
                    ))}

                </div>

                {/* Summary */}
                <div className="h-fit rounded-3xl bg-[#F8F6F2] p-7">

                    <h2 className="text-2xl font-bold">
                        Order Summary
                    </h2>

                    <div className="mt-7 flex justify-between text-gray-600">
                        <span>Subtotal</span>

                        <span className="font-semibold text-gray-900">
                            PKR {subtotal.toLocaleString()}
                        </span>
                    </div>

                    <div className="mt-4 flex justify-between gap-4 text-gray-600">
                        <span>Shipping</span>
                        <span className="text-right font-semibold text-gray-900">
                            {freeShipping ? "Free Shipping" : "Calculated at checkout"}
                        </span>
                    </div>

                    <div className="mt-4 flex justify-between gap-4 text-gray-600">
                        <span>Gift wrapping</span>
                        <span className="font-semibold text-gray-900">
                            PKR {giftWrapTotal.toLocaleString()}
                        </span>
                    </div>

                    <div className="my-5 border-t border-gray-300" />

                    <div className="flex justify-between text-lg font-bold">
                        <span>Items total</span>

                        <span className="text-[#C8A45D]">
                            PKR {(subtotal + giftWrapTotal).toLocaleString()}
                        </span>
                    </div>

                    <p className="mt-3 text-xs leading-5 text-gray-500">
                        Delivery is calculated at checkout using your city and the
                        combined weight of your gifts.
                    </p>

                    <Link
                        href="/checkout"
                        className="mt-7 flex w-full items-center justify-center rounded-full bg-black py-4 font-semibold !text-white transition hover:bg-[#C8A45D] hover:!text-white"
                    >
                        Proceed to Checkout
                    </Link>

                    <Link
                        href="/shop"
                        className="mt-4 block text-center text-sm text-gray-500 hover:text-black"
                    >
                        Continue Shopping
                    </Link>

                </div>

            </div>

        </main>
    );
}