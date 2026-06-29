import React, { useState } from "react";
import { Order } from "@/api/entities";
import { SendEmail } from "@/api/integrations";
import { Link, useNavigate } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  CreditCard,
  User,
  Phone,
  MapPin,
  ArrowRight,
  CheckCircle,
  Loader2,
  ShoppingBag,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../components/shared/CartContext";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const [form, setForm] = useState({
    customer_name: "",
    customer_phone: "",
    customer_address: "",
    customer_email: "",
  });
  const [loading, setLoading] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");

  const generateCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++)
      code += chars[Math.floor(Math.random() * chars.length)];
    return code;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const code = generateCode();
    await Order.create({
      items: cart,
      total: totalPrice,
      customer_name: form.customer_name,
      customer_phone: form.customer_phone,
      customer_address: form.customer_address,
      status: "pending",
      payment_authority: "MOCK-" + Date.now(),
      tracking_code: code,
    });
    if (form.customer_email) {
      const itemsList = cart
        .map(
          (i) =>
            `• ${i.title} (${i.quantity} عدد) - ${(i.price * i.quantity).toLocaleString("fa-IR")} تومان`,
        )
        .join("\n");
      await SendEmail({
        to: form.customer_email,
        subject: `تأیید سفارش پت‌کلینیک - کد رهگیری: ${code}`,
        body: `سلام ${form.customer_name} عزیز،\n\nسفارش شما با موفقیت ثبت شد.\n\n🛒 جزئیات سفارش:\n${itemsList}\n\n💰 مجموع: ${totalPrice.toLocaleString("fa-IR")} تومان\n\n🔑 کد رهگیری شما: ${code}\n\nبا این کد می‌توانید وضعیت سفارش خود را در سایت پیگیری کنید.\n\nممنون از خرید شما ❤️\nتیم پت‌کلینیک`,
      });
    }
    clearCart();
    setTrackingCode(code);
    setLoading(false);
  };

  if (trackingCode) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md w-full"
        >
          <div className="w-20 h-20 rounded-full bg-purple-100 flex items-center justify-center mx-auto mb-6">
            <CheckCircle className="w-10 h-10 text-[#9B72CF]" />
          </div>
          <h2 className="text-2xl font-extrabold text-gray-900 mb-2">
            سفارش شما ثبت شد!
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-6">
            کد رهگیری زیر را ذخیره کنید. با این کد می‌توانید وضعیت سفارش را
            پیگیری کنید.
          </p>

          <div className="bg-gradient-to-br from-[#9B72CF] via-[#C084BE] to-[#E879A8] rounded-3xl p-8 mb-8 shadow-2xl shadow-purple-400/20">
            <p className="text-white/70 text-xs mb-3 font-medium">
              کد رهگیری شما
            </p>
            <p className="text-white text-5xl font-extrabold tracking-[0.4em] mb-4 font-mono">
              {trackingCode}
            </p>
            <button
              onClick={() => navigator.clipboard?.writeText(trackingCode)}
              className="text-white/70 hover:text-white text-xs border border-white/20 px-4 py-1.5 rounded-full transition-all hover:border-white/40"
            >
              کپی کد
            </button>
          </div>

          <div className="flex gap-3">
            <Link
              to={createPageUrl("TrackOrder")}
              className="flex-1 bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] text-white py-3 rounded-xl font-semibold text-sm transition-all shadow-lg"
            >
              پیگیری سفارش
            </Link>
            <Link
              to={createPageUrl("Home")}
              className="flex-1 border border-gray-200 text-gray-600 hover:bg-gray-50 py-3 rounded-xl font-semibold text-sm transition-all"
            >
              بازگشت به خانه
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <ShoppingBag className="w-16 h-16 text-gray-200 mx-auto mb-4" />
          <p className="text-gray-400 text-lg mb-6">سبد خرید شما خالی است</p>
          <Link
            to={createPageUrl("Shop")}
            className="inline-flex items-center gap-2 bg-gradient-to-r from-[#9B72CF] to-[#C084BE] text-white px-7 py-3 rounded-xl font-semibold text-sm"
          >
            رفتن به فروشگاه
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Link
            to={createPageUrl("Cart")}
            className="inline-flex items-center gap-1 text-sm text-gray-400 hover:text-[#9B72CF] transition-colors mb-6"
          >
            <ArrowRight className="w-3 h-3" />
            بازگشت به سبد خرید
          </Link>
          <h1 className="text-3xl font-extrabold text-gray-900 mb-10">
            تکمیل سفارش
          </h1>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <form onSubmit={handleSubmit} className="lg:col-span-2 space-y-5">
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h3 className="font-bold text-gray-900 mb-6 flex items-center gap-2">
                <User className="w-5 h-5 text-[#9B72CF]" />
                اطلاعات مشتری
              </h3>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    نام و نام خانوادگی
                  </label>
                  <input
                    type="text"
                    required
                    value={form.customer_name}
                    onChange={(e) =>
                      setForm({ ...form, customer_name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm transition-all"
                    placeholder="نام کامل خود را وارد کنید"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.customer_phone}
                    onChange={(e) =>
                      setForm({ ...form, customer_phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm transition-all"
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    ایمیل (برای دریافت تأییدیه)
                  </label>
                  <input
                    type="email"
                    value={form.customer_email}
                    onChange={(e) =>
                      setForm({ ...form, customer_email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm transition-all"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    آدرس
                  </label>
                  <textarea
                    required
                    rows={3}
                    value={form.customer_address}
                    onChange={(e) =>
                      setForm({ ...form, customer_address: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm transition-all resize-none"
                    placeholder="آدرس کامل ارسال سفارش"
                  />
                </div>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] disabled:from-gray-300 disabled:to-gray-300 text-white py-4 rounded-xl font-bold text-sm transition-all shadow-lg shadow-purple-400/20 flex items-center justify-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <>
                  <CreditCard className="w-4 h-4" />
                  ثبت و پرداخت سفارش
                </>
              )}
            </button>
          </form>

          {/* Order Summary */}
          <div className="bg-white rounded-2xl border border-gray-100 p-6 h-fit sticky top-24">
            <h3 className="font-bold text-gray-900 mb-5">خلاصه سفارش</h3>
            <div className="space-y-3 mb-6">
              {cart.map((item) => (
                <div
                  key={item.product_id}
                  className="flex justify-between items-center text-sm"
                >
                  <div className="flex items-center gap-2">
                    <span className="w-6 h-6 rounded-md bg-gray-100 flex items-center justify-center text-xs font-bold text-gray-500">
                      {item.quantity}
                    </span>
                    <span className="text-gray-600 line-clamp-1">
                      {item.title}
                    </span>
                  </div>
                  <span className="text-gray-800 font-medium whitespace-nowrap">
                    {(item.price * item.quantity).toLocaleString("fa-IR")}
                  </span>
                </div>
              ))}
            </div>
            <div className="border-t border-gray-100 pt-4">
              <div className="flex justify-between items-center">
                <span className="font-bold text-gray-900">مجموع</span>
                <span className="font-extrabold text-[#8B5CF6] text-xl">
                  {totalPrice.toLocaleString("fa-IR")}
                  <span className="text-xs font-normal text-gray-400 mr-1">
                    تومان
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
