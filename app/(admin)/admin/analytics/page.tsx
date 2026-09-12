import { prisma } from "@/lib/prisma";
import AnalyticsCharts from "@/app/components/admin/analytics/AnalyticsCharts";

export default async function AnalyticsPage() {

  const totalOrders = await prisma.order.count();

  const totalRevenue = await prisma.order.aggregate({
    _sum: {
      total: true,
    },
    where: {
      status: "DELIVERED",
    },
  });

  const pendingOrders = await prisma.order.count({
  where:{
    status:"PENDING"
  }
});


const processingOrders = await prisma.order.count({
  where:{
    status:"PROCESSING"
  }
});


const shippedOrders = await prisma.order.count({
  where:{
    status:"SHIPPED"
  }
});


const deliveredOrders = await prisma.order.count({
  where:{
    status:"DELIVERED"
  }
});


const cancelledOrders = await prisma.order.count({
  where:{
    status:"CANCELLED"
  }
});
  const payments = await prisma.order.groupBy({
    by: ["paymentStatus"],
    _count: {
      id: true,
    },
  });

  // ================= Monthly Sales =================

  const monthlySales = await prisma.order.findMany({
    select: {
      createdAt: true,
      total: true,
    },
    where: {
      status: "DELIVERED",
    },
    orderBy: {
      createdAt: "asc",
    },
  });

  const salesMap = new Map<string, number>();

  monthlySales.forEach((order) => {

    const month = new Date(order.createdAt).toLocaleString("default", {
      month: "short",
    });

    salesMap.set(
      month,
      (salesMap.get(month) || 0) + order.total
    );

  });

  const salesData = Array.from(salesMap).map(([month, total]) => ({
    month,
    total,
  }));

  // ================= Top Selling Products =================

  const productSales = await prisma.orderItem.groupBy({
    by: ["productName"],

    _sum: {
      quantity: true,
    },

    orderBy: {
      _sum: {
        quantity: "desc",
      },
    },

    take: 5,
  });

  return (

    <div className="space-y-10">

      <div>

        <h1 className="text-3xl font-bold">
          Analytics
        </h1>

        <p className="mt-2 text-gray-500">
          Royal Zahra Business Overview
        </p>

      </div>

      {/* Summary Cards */}

      <div
        className="
        grid
        gap-6
        md:grid-cols-3
      "
      >

        <div className="rounded-2xl border bg-white p-6">

          <h3 className="text-gray-500">
            Total Sales
          </h3>

          <p className="mt-3 text-3xl font-bold">
            Rs {totalRevenue._sum.total || 0}
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-6">

          <h3 className="text-gray-500">
            Total Orders
          </h3>

          <p className="mt-3 text-3xl font-bold">
            {totalOrders}
          </p>

        </div>

        <div className="rounded-2xl border bg-white p-6">

          <h3 className="text-gray-500">
            Completed Orders
          </h3>

          <p className="mt-3 text-3xl font-bold">
            {deliveredOrders}
          </p>

        </div>

      </div>

      {/* Charts */}

      <AnalyticsCharts
      orders={{
pending:pendingOrders,
processing:processingOrders,
shipped:shippedOrders,
delivered:deliveredOrders,
cancelled:cancelledOrders
}}
        payments={payments}
        products={productSales}
        sales={salesData}
      />

    </div>

  );
}