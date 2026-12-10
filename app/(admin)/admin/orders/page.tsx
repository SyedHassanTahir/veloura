import { prisma } from "@/lib/prisma";
import Link from "next/link";


export default async function AdminOrdersPage() {


    const orders = await prisma.order.findMany({

        orderBy: {
            createdAt: "desc",
        },

        include: {
            orderItems: true,
            user: true,
        },

    });



    return (

        <div className="space-y-8">


            <div>

                <h1 className="text-3xl font-bold">
                    Orders
                </h1>


                <p className="mt-2 text-gray-500">
                    Manage customer orders
                </p>

            </div>




            <div className="overflow-x-auto rounded-2xl border bg-white">


                <table className="w-full min-w-[760px]">


                    <thead className="bg-gray-100">

                        <tr>

                            <th className="px-6 py-4 text-left">
                                Customer
                            </th>

                            <th className="px-6 py-4 text-left">
                                Total
                            </th>

                            <th className="px-6 py-4 text-left">
                                Shipping
                            </th>

                            <th className="px-6 py-4 text-left">
                                Payment
                            </th>

                            <th className="px-6 py-4 text-left">
                                Status
                            </th>

                            <th className="px-6 py-4 text-left">
                                Action
                            </th>

                        </tr>


                    </thead>



                    <tbody>


                    {
                        orders.length === 0 ? (

                            <tr>

                                <td
                                colSpan={6}
                                className="py-20 text-center text-gray-500"
                                >

                                    No orders found

                                </td>

                            </tr>


                        ) : (


                            orders.map((order)=>(


                                <tr
                                key={order.id}
                                className="border-t"
                                >


                                    <td className="px-6 py-4">

                                        <p className="font-semibold">
                                            {order.customerName}
                                        </p>


                                        <p className="text-sm text-gray-500">
                                            {order.email}
                                        </p>


                                    </td>




                                    <td className="px-6 py-4">

                                        Rs {order.total}

                                    </td>

                                    <td className="px-6 py-4">
                                        <p>Rs {order.shippingCost}</p>
                                        <p className="text-xs text-gray-500">{order.shippingMethod}</p>
                                    </td>

                                    <td className="px-6 py-4">
                                        {order.paymentMethod ?? "—"}
                                    </td>




                                    <td className="px-6 py-4">

                                        {order.status}

                                    </td>




                                    <td className="px-6 py-4">


                                        <Link

                                        href={`/admin/orders/${order.id}`}

                                        className="
                                        rounded-lg
                                        border
                                        px-3
                                        py-1
                                        text-sm
                                        "

                                        >

                                            View

                                        </Link>


                                    </td>



                                </tr>


                            ))

                        )
                    }


                    </tbody>



                </table>


            </div>


        </div>

    );

}