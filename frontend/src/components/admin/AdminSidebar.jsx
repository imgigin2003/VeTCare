import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import {
  PawPrint,
  Package,
  ShoppingCart,
  Calendar,
  LayoutDashboard,
  ArrowRight,
} from "lucide-react";

const menuItems = [
  { key: "dashboard", label: "داشبورد", icon: LayoutDashboard },
  { key: "products", label: "محصولات", icon: Package },
  { key: "orders", label: "سفارش‌ها", icon: ShoppingCart },
  { key: "appointments", label: "نوبت‌ها", icon: Calendar },
];

export default function AdminSidebar({ activeTab, setActiveTab }) {
  return (
    <aside className="w-64 bg-white border-l border-gray-100 min-h-screen p-6 hidden lg:block">
      <div className="flex items-center gap-2.5 mb-10">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#0D5C3E] to-[#2DA87E] flex items-center justify-center">
          <PawPrint className="w-5 h-5 text-white" />
        </div>
        <div>
          <h1 className="font-bold text-[#0D5C3E]">پنل مدیریت</h1>
          <p className="text-[10px] text-gray-400">PetClinic Admin</p>
        </div>
      </div>

      <nav className="space-y-1">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.key}
              onClick={() => setActiveTab(item.key)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                activeTab === item.key
                  ? "bg-[#0D5C3E] text-white shadow-lg shadow-green-900/20"
                  : "text-gray-500 hover:bg-gray-50"
              }`}
            >
              <Icon className="w-4 h-4" />
              {item.label}
            </button>
          );
        })}
      </nav>

      <div className="mt-10 pt-6 border-t border-gray-100">
        <Link
          to={createPageUrl("Home")}
          className="flex items-center gap-2 text-sm text-gray-400 hover:text-[#0D5C3E] transition-colors"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به سایت
        </Link>
      </div>
    </aside>
  );
}
