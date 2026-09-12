"use client";

import Image from "next/image";
import Link from "next/link";
import { Trash2, Minus, Plus } from "lucide-react";
import { useStore } from "@/app/context/StoreContext";

export default function CartPage() {
    const {
        cart,
        removeFromCart,
        updateCartQuantity,
    } = useStore();

    const subtotal = cart.reduce(
        (total, item) =>
            total + item.price * item.quantity,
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
                            className="flex gap-5 rounded-3xl border border-gray-200 bg-white p-5"
                        >

                            {/* Image */}
                            <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-[#F8F6F2]">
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
                                    <h2 className="font-semibold text-gray-900">
                                        {item.name}
                                    </h2>

                                    <p className="mt-1 font-semibold text-[#C8A45D]">
                                        PKR {item.price.toLocaleString()}
                                    </p>
                                </div>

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
                                            className="px-4 py-2 hover:bg-gray-100"
                                        >
                                            <Minus size={15} />
                                        </button>

                                        <span className="min-w-10 text-center font-semibold">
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
                                            className="px-4 py-2 hover:bg-gray-100"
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
                                        className="flex items-center gap-2 text-sm text-red-500 transition hover:text-red-700"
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

                    <div className="my-5 border-t border-gray-300" />

                    <div className="flex justify-between text-lg font-bold">
                        <span>Total</span>

                        <span className="text-[#C8A45D]">
                            PKR {subtotal.toLocaleString()}
                        </span>
                    </div>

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