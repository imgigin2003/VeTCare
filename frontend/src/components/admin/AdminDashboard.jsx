import React from "react";
import { Package, ShoppingCart, Calendar, DollarSign } from "lucide-react";

export default function AdminDashboard({ products, orders, appointments }) {
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  const stats = [
    {
      label: "محصولات",
      value: products.length,
      icon: Package,
      color: "from-blue-500 to-blue-600",
    },
    {
      label: "سفارش‌ها",
      value: orders.length,
      icon: ShoppingCart,
      color: "from-green-500 to-green-600",
    },
    {
      label: "نوبت‌ها",
      value: appointments.length,
      icon: Calendar,
      color: "from-purple-500 to-purple-600",
    },
    {
      label: "درآمد کل",
      value: `${totalRevenue.toLocaleString("fa-IR")} ت`,
      icon: DollarSign,
      color: "from-amber-500 to-amber-600",
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-8">داشبورد</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div
              key={i}
              className="bg-white rounded-2xl border border-gray-100 p-6 hover:shadow-lg hover:shadow-gray-100 transition-all"
            >
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm text-gray-400 mb-1">{stat.label}</p>
                  <p className="text-2xl font-extrabold text-gray-900">
                    {stat.value}
                  </p>
                </div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Recent Orders */}
      <div className="mt-10">
        <h3 className="font-bold text-gray-900 mb-4">آخرین سفارش‌ها</h3>
        <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
          {orders.length === 0 ? (
            <p className="text-gray-400 text-center py-10 text-sm">
              سفارشی وجود ندارد
            </p>
          ) : (
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    مشتری
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    مبلغ
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    وضعیت
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    تاریخ
                  </th>
                </tr>
              </thead>
              <tbody>
                {orders.slice(0, 5).map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-50 hover:bg-gray-50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {order.customer_name || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {Number(order.total).toLocaleString("fa-IR")} تومان
                    </td>
                    <td className="px-6 py-4">
                      <StatusBadge status={order.status} />
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {order.created_date?.slice(0, 10)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const colors = {
    pending: "bg-yellow-100 text-yellow-700",
    paid: "bg-green-100 text-green-700",
    shipped: "bg-blue-100 text-blue-700",
    delivered: "bg-emerald-100 text-emerald-700",
    cancelled: "bg-red-100 text-red-700",
    confirmed: "bg-green-100 text-green-700",
    completed: "bg-emerald-100 text-emerald-700",
  };
  const labels = {
    pending: "در انتظار",
    paid: "پرداخت شده",
    shipped: "ارسال شده",
    delivered: "تحویل شده",
    cancelled: "لغو شده",
    confirmed: "تایید شده",
    completed: "تکمیل شده",
  };
  return (
    <span
      className={`text-xs font-medium px-3 py-1 rounded-full ${colors[status] || "bg-gray-100 text-gray-600"}`}
    >
      {labels[status] || status}
    </span>
  );
}
