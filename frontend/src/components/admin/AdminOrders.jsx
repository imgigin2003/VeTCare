import React from "react";
import { Order } from "@/api/entities";
import { useQueryClient } from "@tanstack/react-query";
import { ShoppingCart } from "lucide-react";

const statusLabels = {
  pending: "در انتظار",
  paid: "پرداخت شده",
  shipped: "ارسال شده",
  delivered: "تحویل شده",
  cancelled: "لغو شده",
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  paid: "bg-green-100 text-green-700",
  shipped: "bg-blue-100 text-blue-700",
  delivered: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AdminOrders({ orders }) {
  const queryClient = useQueryClient();

  const handleStatusChange = async (orderId, newStatus) => {
    await Order.update(orderId, { status: newStatus });
    queryClient.invalidateQueries({ queryKey: ["admin-orders"] });
  };

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-8">سفارش‌ها</h2>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {orders.length === 0 ? (
          <div className="text-center py-16">
            <ShoppingCart className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">سفارشی وجود ندارد</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    مشتری
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    تلفن
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    آیتم‌ها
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
                {orders.map((order) => (
                  <tr
                    key={order.id}
                    className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {order.customer_name || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" dir="ltr">
                      {order.customer_phone || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {order.items?.length || 0} آیتم
                    </td>
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      {Number(order.total).toLocaleString("fa-IR")} تومان
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={order.status || "pending"}
                        onChange={(e) =>
                          handleStatusChange(order.id, e.target.value)
                        }
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[order.status] || "bg-gray-100 text-gray-600"}`}
                      >
                        {Object.entries(statusLabels).map(([val, label]) => (
                          <option key={val} value={val}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-400">
                      {order.created_date?.slice(0, 10)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
