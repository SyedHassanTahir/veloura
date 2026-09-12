"use client";

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  Legend,
  CartesianGrid,
} from "recharts";

const ORDER_COLORS = {
  Pending: "#EAB308",
  Processing: "#F97316",
  Shipped: "#3B82F6",
  Delivered: "#22C55E",
  Cancelled: "#EF4444",
};

const PAYMENT_COLORS = {
  PENDING: "#FACC15",
  VERIFIED: "#22C55E",
  REJECTED: "#EF4444",
};

export default function AnalyticsCharts({
  orders,
  payments,
  products,
  sales,
}: any) {

  const orderData = [

{
name:"Pending",
value:orders.pending
},

{
name:"Processing",
value:orders.processing
},

{
name:"Shipped",
value:orders.shipped
},

{
name:"Delivered",
value:orders.delivered
},

{
name:"Cancelled",
value:orders.cancelled
}

];

  const paymentData = payments.map((item: any) => ({
    name: item.paymentStatus,
    value: item._count.id,
  }));

  const productData = products.map((item: any) => ({
    name: item.productName,
    value: item._sum.quantity ?? 0,
  }));

  const salesData = sales.map((item: any) => ({
    month: item.month,
    sales: item.total,
  }));

  return (
    <div className="space-y-8">

      {/* ===================== TOP ROW ===================== */}

      <div className="grid gap-8 lg:grid-cols-2">

        {/* ORDER STATUS */}

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-semibold">
            Order Status
          </h2>

          <ResponsiveContainer width="100%" height={320}>

            <PieChart>

              <Pie
                data={orderData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >

                {orderData.map((item) => (

  <Cell
    key={item.name}
    fill={
      ORDER_COLORS[
        item.name as keyof typeof ORDER_COLORS
      ]
    }
  />

))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

        {/* PAYMENT STATUS */}

        <div className="rounded-2xl border bg-white p-6 shadow-sm">

          <h2 className="mb-6 text-xl font-semibold">
            Payment Status
          </h2>

          <ResponsiveContainer width="100%" height={320}>

            <PieChart>

              <Pie
                data={paymentData}
                dataKey="value"
                nameKey="name"
                outerRadius={110}
                label
              >

                {paymentData.map((item: any) => (

                  <Cell
                    key={item.name}
                    fill={
                      PAYMENT_COLORS[
                        item.name as keyof typeof PAYMENT_COLORS
                      ] || "#8884d8"
                    }
                  />

                ))}

              </Pie>

              <Tooltip />

              <Legend />

            </PieChart>

          </ResponsiveContainer>

        </div>

      </div>

      {/* ===================== MONTHLY SALES ===================== */}

      <div className="rounded-2xl border bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-semibold">
          Monthly Revenue
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={salesData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="month" />

            <YAxis />

            <Tooltip
              formatter={(value: any) => [
                `Rs ${Number(value).toLocaleString()}`,
                "Revenue",
              ]}
            />

            <Bar
              dataKey="sales"
              fill="#D4AF37"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

      {/* ===================== TOP PRODUCTS ===================== */}

      <div className="rounded-2xl border bg-white p-6 shadow-sm">

        <h2 className="mb-6 text-xl font-semibold">
          Top Selling Products
        </h2>

        <ResponsiveContainer width="100%" height={350}>

          <BarChart data={productData}>

            <CartesianGrid strokeDasharray="3 3" />

            <XAxis dataKey="name" />

            <YAxis />

            <Tooltip
              formatter={(value: any) => [
                value,
                "Units Sold",
              ]}
            />

            <Bar
              dataKey="value"
              fill="#D4AF37"
              radius={[8, 8, 0, 0]}
            />

          </BarChart>

        </ResponsiveContainer>

      </div>

    </div>
  );
}   