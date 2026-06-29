import React, { useState } from "react";
import { Order, Appointment } from "@/api/entities";
import { motion, AnimatePresence } from "framer-motion";
import {
  Search,
  Package,
  Calendar,
  CheckCircle2,
  Clock,
  Truck,
  XCircle,
  ChevronLeft,
  ShoppingBag,
  Stethoscope,
  AlertCircle,
  Loader2,
} from "lucide-react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";

const orderStatusSteps = [
  { key: "pending", label: "ثبت سفارش", icon: ShoppingBag },
  { key: "paid", label: "پرداخت شده", icon: CheckCircle2 },
  { key: "shipped", label: "ارسال شده", icon: Truck },
  { key: "delivered", label: "تحویل داده شد", icon: Package },
];

const appointmentStatusSteps = [
  { key: "pending", label: "ثبت نوبت", icon: Calendar },
  { key: "confirmed", label: "تایید شده", icon: CheckCircle2 },
  { key: "completed", label: "تکمیل شده", icon: Stethoscope },
];

const orderStatusIndex = {
  pending: 0,
  paid: 1,
  shipped: 2,
  delivered: 3,
  cancelled: -1,
};
const appointmentStatusIndex = {
  pending: 0,
  confirmed: 1,
  completed: 2,
  cancelled: -1,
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

export default function TrackOrder() {
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null); // { type: 'order'|'appointment', data: {...} }
  const [error, setError] = useState("");

  const handleSearch = async () => {
    if (code.trim().length < 6) return;
    setLoading(true);
    setError("");
    setResult(null);

    const [orders, appointments] = await Promise.all([
      Order.filter({
        tracking_code: code.trim().toUpperCase(),
      }),
      Appointment.filter({
        tracking_code: code.trim().toUpperCase(),
      }),
    ]);

    if (orders && orders.length > 0) {
      setResult({ type: "order", data: orders[0] });
    } else if (appointments && appointments.length > 0) {
      setResult({ type: "appointment", data: appointments[0] });
    } else {
      setError("کدی با این مشخصات یافت نشد. لطفاً کد را بررسی کنید.");
    }
    setLoading(false);
  };

  const isCancelled = result?.data?.status === "cancelled";
  const steps =
    result?.type === "order" ? orderStatusSteps : appointmentStatusSteps;
  const currentStepIndex =
    result?.type === "order"
      ? orderStatusIndex[result?.data?.status]
      : appointmentStatusIndex[result?.data?.status];

  return (
    <div className="min-h-screen py-16 px-4 sm:px-6">
      <div className="max-w-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-[#5B21B6] to-[#7C3AED] flex items-center justify-center mx-auto mb-5 shadow-xl shadow-purple-900/20">
            <Search className="w-7 h-7 text-white" />
          </div>
          <span className="text-[#7C3AED] text-sm font-semibold">پیگیری</span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-2 mb-3">
            پیگیری سفارش یا نوبت
          </h1>
          <p className="text-gray-400 text-sm">
            کد رهگیری ۶ رقمی که هنگام ثبت دریافت کردید را وارد کنید
          </p>
        </motion.div>

        {/* Search Box */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 p-8 mb-8"
        >
          <label className="block text-sm font-semibold text-gray-700 mb-3">
            کد رهگیری
          </label>
          <div className="flex gap-3">
            <input
              type="text"
              value={code}
              onChange={(e) => setCode(e.target.value.toUpperCase())}
              onKeyDown={(e) => e.key === "Enter" && handleSearch()}
              maxLength={6}
              placeholder="مثال: AB1234"
              dir="ltr"
              className="flex-1 px-5 py-4 rounded-2xl border-2 border-gray-200 focus:border-[#7C3AED] focus:ring-4 focus:ring-[#7C3AED]/10 outline-none text-center text-2xl font-bold tracking-[0.3em] text-gray-800 placeholder:text-sm placeholder:tracking-normal placeholder:font-normal placeholder:text-gray-300 transition-all"
            />
            <button
              onClick={handleSearch}
              disabled={loading || code.trim().length < 6}
              className="px-7 py-4 bg-[#5B21B6] hover:bg-[#4C1D95] disabled:bg-gray-200 disabled:cursor-not-allowed text-white rounded-2xl font-bold text-sm transition-all shadow-lg shadow-purple-900/20 flex items-center gap-2"
            >
              {loading ? (
                <Loader2 className="w-5 h-5 animate-spin" />
              ) : (
                <Search className="w-5 h-5" />
              )}
              <span className="hidden sm:inline">جستجو</span>
            </button>
          </div>

          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-4 flex items-center gap-2 text-red-500 bg-red-50 px-4 py-3 rounded-xl text-sm"
            >
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              {error}
            </motion.div>
          )}
        </motion.div>

        {/* Result */}
        <AnimatePresence>
          {result && (
            <motion.div
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
            >
              {/* Status Card */}
              <div className="bg-white rounded-3xl border border-gray-100 shadow-xl shadow-gray-100 overflow-hidden mb-5">
                {/* Header */}
                <div
                  className={`p-6 ${isCancelled ? "bg-red-50" : "bg-gradient-to-l from-[#5B21B6]/5 to-[#7C3AED]/5"}`}
                >
                  <div className="flex items-start justify-between">
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        {result.type === "order" ? (
                          <ShoppingBag className="w-4 h-4 text-[#7C3AED]" />
                        ) : (
                          <Calendar className="w-4 h-4 text-[#7C3AED]" />
                        )}
                        <span className="text-xs font-semibold text-[#7C3AED] uppercase tracking-wide">
                          {result.type === "order"
                            ? "سفارش آنلاین"
                            : "نوبت دامپزشکی"}
                        </span>
                      </div>
                      <p className="font-bold text-gray-900 text-lg">
                        {result.type === "order"
                          ? result.data.customer_name
                          : result.data.owner_name}
                      </p>
                      <p className="text-xs text-gray-400 mt-0.5 font-mono">
                        {result.data.tracking_code}
                      </p>
                    </div>
                    <StatusBadge status={result.data.status} />
                  </div>
                </div>

                {/* Progress Steps */}
                {!isCancelled && (
                  <div className="px-8 py-6 border-b border-gray-100">
                    <div className="flex items-center justify-between relative">
                      <div className="absolute top-5 right-5 left-5 h-0.5 bg-gray-100 z-0">
                        <div
                          className="h-full bg-gradient-to-l from-[#7C3AED] to-[#5B21B6] transition-all duration-1000"
                          style={{
                            width: `${(currentStepIndex / (steps.length - 1)) * 100}%`,
                          }}
                        />
                      </div>
                      {steps.map((step, i) => {
                        const Icon = step.icon;
                        const done = i <= currentStepIndex;
                        const active = i === currentStepIndex;
                        return (
                          <div
                            key={step.key}
                            className="flex flex-col items-center gap-2 z-10"
                          >
                            <motion.div
                              initial={false}
                              animate={active ? { scale: [1, 1.15, 1] } : {}}
                              transition={{
                                duration: 0.5,
                                repeat: active ? Infinity : 0,
                                repeatDelay: 2,
                              }}
                              className={`w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-500 ${
                                done
                                  ? "bg-[#5B21B6] border-[#5B21B6] shadow-lg shadow-purple-900/20"
                                  : "bg-white border-gray-200"
                              }`}
                            >
                              <Icon
                                className={`w-4 h-4 ${done ? "text-white" : "text-gray-300"}`}
                              />
                            </motion.div>
                            <span
                              className={`text-[10px] font-medium text-center max-w-[60px] leading-4 ${done ? "text-[#5B21B6]" : "text-gray-300"}`}
                            >
                              {step.label}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {isCancelled && (
                  <div className="px-8 py-6 border-b border-gray-100 flex items-center gap-3 text-red-500">
                    <XCircle className="w-5 h-5" />
                    <p className="text-sm font-medium">
                      این {result.type === "order" ? "سفارش" : "نوبت"} لغو شده
                      است.
                    </p>
                  </div>
                )}

                {/* Details */}
                <div className="p-6 grid grid-cols-2 gap-4">
                  {result.type === "order" ? (
                    <>
                      <InfoItem
                        icon={<ShoppingBag className="w-4 h-4" />}
                        label="تعداد محصولات"
                        value={`${result.data.items?.length || 0} آیتم`}
                      />
                      <InfoItem
                        icon={<Package className="w-4 h-4" />}
                        label="مبلغ کل"
                        value={`${Number(result.data.total).toLocaleString("fa-IR")} تومان`}
                      />
                      <InfoItem
                        icon={<Clock className="w-4 h-4" />}
                        label="تاریخ ثبت"
                        value={result.data.created_date?.slice(0, 10)}
                      />
                      {result.data.customer_phone && (
                        <InfoItem
                          icon={<ChevronLeft className="w-4 h-4" />}
                          label="شماره تماس"
                          value={result.data.customer_phone}
                          dir="ltr"
                        />
                      )}
                    </>
                  ) : (
                    <>
                      <InfoItem
                        icon={
                          <span className="text-base">
                            {petEmojis[result.data.pet_type] || "🐾"}
                          </span>
                        }
                        label="نام حیوان"
                        value={result.data.pet_name}
                      />
                      <InfoItem
                        icon={<Stethoscope className="w-4 h-4" />}
                        label="خدمت"
                        value={
                          serviceLabels[result.data.service] ||
                          result.data.service
                        }
                      />
                      <InfoItem
                        icon={<Calendar className="w-4 h-4" />}
                        label="تاریخ نوبت"
                        value={result.data.date}
                      />
                      <InfoItem
                        icon={<Clock className="w-4 h-4" />}
                        label="ساعت"
                        value={result.data.time}
                      />
                    </>
                  )}
                </div>
              </div>

              {/* Actions */}
              <div className="flex gap-3">
                <button
                  onClick={() => {
                    setResult(null);
                    setCode("");
                  }}
                  className="flex-1 py-3 rounded-2xl border border-gray-200 text-gray-500 font-medium text-sm hover:bg-gray-50 transition-all"
                >
                  جستجوی جدید
                </button>
                <Link
                  to={createPageUrl("Home")}
                  className="flex-1 py-3 rounded-2xl bg-[#5B21B6] text-white font-semibold text-sm text-center hover:bg-[#4C1D95] transition-all"
                >
                  بازگشت به خانه
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Helper */}
        {!result && !loading && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
          >
            <div className="grid grid-cols-2 gap-4 mt-4">
              <Link
                to={createPageUrl("Shop")}
                className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-amber-50 flex items-center justify-center">
                  <ShoppingBag className="w-5 h-5 text-amber-500" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    خرید محصول
                  </p>
                  <p className="text-xs text-gray-400">فروشگاه آنلاین</p>
                </div>
              </Link>
              <Link
                to={createPageUrl("Appointment")}
                className="bg-white rounded-2xl border border-gray-100 p-5 flex items-center gap-3 hover:shadow-md hover:-translate-y-0.5 transition-all group"
              >
                <div className="w-10 h-10 rounded-xl bg-purple-50 flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-[#7C3AED]" />
                </div>
                <div>
                  <p className="text-sm font-semibold text-gray-800">
                    رزرو نوبت
                  </p>
                  <p className="text-xs text-gray-400">نوبت‌دهی آنلاین</p>
                </div>
              </Link>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}

function InfoItem({ icon, label, value, dir }) {
  return (
    <div className="flex items-start gap-2.5 p-3 bg-gray-50 rounded-xl">
      <span className="text-gray-400 mt-0.5">{icon}</span>
      <div>
        <p className="text-[10px] text-gray-400 mb-0.5">{label}</p>
        <p
          className={`text-sm font-semibold text-gray-800 ${dir === "ltr" ? "text-left" : ""}`}
          dir={dir}
        >
          {value}
        </p>
      </div>
    </div>
  );
}

function StatusBadge({ status }) {
  const map = {
    pending: { label: "در انتظار", cls: "bg-yellow-100 text-yellow-700" },
    paid: { label: "پرداخت شده", cls: "bg-green-100 text-green-700" },
    shipped: { label: "ارسال شده", cls: "bg-blue-100 text-blue-700" },
    delivered: { label: "تحویل شده", cls: "bg-emerald-100 text-emerald-700" },
    confirmed: { label: "تایید شده", cls: "bg-green-100 text-green-700" },
    completed: { label: "تکمیل شده", cls: "bg-emerald-100 text-emerald-700" },
    cancelled: { label: "لغو شده", cls: "bg-red-100 text-red-700" },
  };
  const s = map[status] || { label: status, cls: "bg-gray-100 text-gray-700" };
  return (
    <span className={`text-xs font-bold px-3 py-1.5 rounded-full ${s.cls}`}>
      {s.label}
    </span>
  );
}
