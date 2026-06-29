import React from "react";
import { Appointment } from "@/api/entities";
import { useQueryClient } from "@tanstack/react-query";
import { Calendar } from "lucide-react";

const statusLabels = {
  pending: "در انتظار",
  confirmed: "تایید شده",
  completed: "تکمیل شده",
  cancelled: "لغو شده",
};

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  completed: "bg-emerald-100 text-emerald-700",
  cancelled: "bg-red-100 text-red-700",
};

const serviceLabels = {
  checkup: "معاینه عمومی",
  vaccination: "واکسیناسیون",
  surgery: "جراحی",
  dental: "دندانپزشکی",
  grooming: "آرایش و بهداشت",
  lab: "آزمایشگاه",
  emergency: "اورژانس",
};

const petEmojis = {
  dog: "🐕",
  cat: "🐈",
  bird: "🐦",
  rabbit: "🐇",
  fish: "🐟",
  reptile: "🦎",
  other: "🐾",
};

export default function AdminAppointments({ appointments }) {
  const queryClient = useQueryClient();

  const handleStatusChange = async (id, newStatus) => {
    await Appointment.update(id, { status: newStatus });
    queryClient.invalidateQueries({ queryKey: ["admin-appointments"] });
  };

  return (
    <div>
      <h2 className="text-2xl font-extrabold text-gray-900 mb-8">نوبت‌ها</h2>

      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {appointments.length === 0 ? (
          <div className="text-center py-16">
            <Calendar className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">نوبتی وجود ندارد</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    حیوان
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    صاحب
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    تلفن
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    خدمت
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    تاریخ
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    ساعت
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    کد رهگیری
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    وضعیت
                  </th>
                </tr>
              </thead>
              <tbody>
                {appointments.map((apt) => (
                  <tr
                    key={apt.id}
                    className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-4 text-sm font-medium text-gray-800">
                      <span className="ml-1">
                        {petEmojis[apt.pet_type] || "🐾"}
                      </span>
                      {apt.pet_name || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-600">
                      {apt.owner_name || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" dir="ltr">
                      {apt.phone || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500">
                      {serviceLabels[apt.service] || apt.service}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" dir="ltr">
                      {apt.date || "-"}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-500" dir="ltr">
                      {apt.time || "-"}
                    </td>
                    <td
                      className="px-6 py-4 text-sm font-mono text-gray-600"
                      dir="ltr"
                    >
                      {apt.tracking_code || "-"}
                    </td>
                    <td className="px-6 py-4">
                      <select
                        value={apt.status || "pending"}
                        onChange={(e) =>
                          handleStatusChange(apt.id, e.target.value)
                        }
                        className={`text-xs font-medium px-3 py-1.5 rounded-full border-0 cursor-pointer ${statusColors[apt.status] || "bg-gray-100 text-gray-600"}`}
                      >
                        {Object.entries(statusLabels).map(([val, label]) => (
                          <option key={val} value={val}>
                            {label}
                          </option>
                        ))}
                      </select>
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
