import React, { useState } from "react";
import { Product, Order, Appointment } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  PawPrint,
  Package,
  ShoppingCart,
  Calendar,
  LayoutDashboard,
  ArrowRight,
  Menu,
  X,
} from "lucide-react";
import AdminDashboard from "../components/admin/AdminDashboard";
import AdminProducts from "../components/admin/AdminProducts";
import AdminOrders from "../components/admin/AdminOrders";
import AdminAppointments from "../components/admin/AdminAppointments";

const menuItems = [
  { key: "dashboard", label: "داشبورد", icon: LayoutDashboard },
  { key: "products", label: "محصولات", icon: Package },
  { key: "orders", label: "سفارش‌ها", icon: ShoppingCart },
  { key: "appointments", label: "نوبت‌ها", icon: Calendar },
];

export default function AdminPanel() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [mobileMenu, setMobileMenu] = useState(false);

  const { data: products } = useQuery({
    queryKey: ["admin-products"],
    queryFn: () => Product.list("-created_date"),
    initialData: [],
  });

  const { data: orders } = useQuery({
    queryKey: ["admin-orders"],
    queryFn: () => Order.list("-created_date"),
    initialData: [],
  });

  const { data: appointments } = useQuery({
    queryKey: ["admin-appointments"],
    queryFn: () => Appointment.list("-created_date"),
    initialData: [],
  });

  return (
    <div dir="rtl" className="min-h-screen bg-[#FAFAFA] flex">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Vazirmatn:wght@100;200;300;400;500;600;700;800;900&display=swap');
        * { font-family: 'Vazirmatn', sans-serif; }
      `}</style>

      {/* Sidebar Desktop */}
      <aside className="w-64 bg-white border-l border-gray-100 min-h-screen p-6 hidden lg:block flex-shrink-0">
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

      {/* Mobile Header */}
      <div className="lg:hidden fixed top-0 left-0 right-0 bg-white border-b border-gray-100 z-40 px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-[#0D5C3E] to-[#2DA87E] flex items-center justify-center">
            <PawPrint className="w-4 h-4 text-white" />
          </div>
          <span className="font-bold text-sm text-[#0D5C3E]">پنل مدیریت</span>
        </div>
        <button onClick={() => setMobileMenu(!mobileMenu)} className="p-2">
          {mobileMenu ? (
            <X className="w-5 h-5" />
          ) : (
            <Menu className="w-5 h-5" />
          )}
        </button>
      </div>

      {mobileMenu && (
        <div
          className="lg:hidden fixed inset-0 z-30 bg-black/30 backdrop-blur-sm"
          onClick={() => setMobileMenu(false)}
        >
          <div
            className="absolute top-14 right-0 w-64 bg-white shadow-xl p-4 space-y-1"
            onClick={(e) => e.stopPropagation()}
          >
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.key}
                  onClick={() => {
                    setActiveTab(item.key);
                    setMobileMenu(false);
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-all ${
                    activeTab === item.key
                      ? "bg-[#0D5C3E] text-white"
                      : "text-gray-500 hover:bg-gray-50"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Content */}
      <main className="flex-1 p-6 lg:p-10 lg:pt-10 pt-20 overflow-auto">
        {activeTab === "dashboard" && (
          <AdminDashboard
            products={products}
            orders={orders}
            appointments={appointments}
          />
        )}
        {activeTab === "products" && <AdminProducts products={products} />}
        {activeTab === "orders" && <AdminOrders orders={orders} />}
        {activeTab === "appointments" && (
          <AdminAppointments appointments={appointments} />
        )}
      </main>
    </div>
  );
}
