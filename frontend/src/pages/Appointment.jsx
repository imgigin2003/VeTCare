import React, { useState } from "react";
import { Appointment as AppointmentEntity } from "@/api/entities";
import { SendEmail } from "@/api/integrations";
import {
  Calendar,
  Clock,
  User,
  Phone,
  PawPrint,
  CheckCircle,
  Loader2,
  Stethoscope,
  Syringe,
  Scissors,
  Heart,
  Sparkles,
  TestTubes,
  AlertTriangle,
  ChevronRight,
  ChevronLeft,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  addMonths,
  subMonths,
  startOfMonth,
  endOfMonth,
  eachDayOfInterval,
  format,
  isBefore,
  startOfDay,
  getDay,
} from "date-fns";

const services = [
  {
    value: "checkup",
    label: "معاینه عمومی",
    icon: Stethoscope,
    color: "from-blue-500 to-blue-600",
  },
  {
    value: "vaccination",
    label: "واکسیناسیون",
    icon: Syringe,
    color: "from-green-500 to-green-600",
  },
  {
    value: "surgery",
    label: "جراحی",
    icon: Scissors,
    color: "from-purple-500 to-purple-600",
  },
  {
    value: "dental",
    label: "دندانپزشکی",
    icon: Heart,
    color: "from-red-500 to-red-600",
  },
  {
    value: "grooming",
    label: "آرایش و بهداشت",
    icon: Sparkles,
    color: "from-amber-500 to-amber-600",
  },
  {
    value: "lab",
    label: "آزمایشگاه",
    icon: TestTubes,
    color: "from-cyan-500 to-cyan-600",
  },
  {
    value: "emergency",
    label: "اورژانس",
    icon: AlertTriangle,
    color: "from-orange-500 to-orange-600",
  },
];

const petTypes = [
  { value: "dog", label: "سگ", emoji: "🐕" },
  { value: "cat", label: "گربه", emoji: "🐈" },
  { value: "bird", label: "پرنده", emoji: "🐦" },
  { value: "rabbit", label: "خرگوش", emoji: "🐇" },
  { value: "fish", label: "ماهی", emoji: "🐟" },
  { value: "reptile", label: "خزنده", emoji: "🦎" },
  { value: "other", label: "سایر", emoji: "🐾" },
];

const timeSlots = [
  "۰۹:۰۰",
  "۰۹:۳۰",
  "۱۰:۰۰",
  "۱۰:۳۰",
  "۱۱:۰۰",
  "۱۱:۳۰",
  "۱۴:۰۰",
  "۱۴:۳۰",
  "۱۵:۰۰",
  "۱۵:۳۰",
  "۱۶:۰۰",
  "۱۶:۳۰",
  "۱۷:۰۰",
  "۱۷:۳۰",
  "۱۸:۰۰",
  "۱۸:۳۰",
  "۱۹:۰۰",
  "۱۹:۳۰",
];

export default function Appointment() {
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [trackingCode, setTrackingCode] = useState("");
  const [form, setForm] = useState({
    service: "",
    pet_type: "",
    pet_name: "",
    owner_name: "",
    phone: "",
    email: "",
    date: "",
    time: "",
    notes: "",
  });

  const generateCode = () => {
    const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    let code = "";
    for (let i = 0; i < 6; i++)
      code += chars[Math.floor(Math.random() * chars.length)];
    return code;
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

  const handleSubmit = async () => {
    setLoading(true);
    const code = generateCode();
    await AppointmentEntity.create({
      ...form,
      status: "pending",
      tracking_code: code,
    });
    if (form.email) {
      await SendEmail({
        to: form.email,
        subject: `تأیید رزرو نوبت پت‌کلینیک - کد رهگیری: ${code}`,
        body: `سلام ${form.owner_name} عزیز،\n\nنوبت شما با موفقیت ثبت شد.\n\n🐾 جزئیات نوبت:\n• حیوان: ${form.pet_name}\n• خدمت: ${serviceLabels[form.service] || form.service}\n• تاریخ: ${form.date}\n• ساعت: ${form.time}\n${form.notes ? `• توضیحات: ${form.notes}` : ""}\n\n🔑 کد رهگیری شما: ${code}\n\nبا این کد می‌توانید وضعیت نوبت خود را در سایت پیگیری کنید.\n\nمنتظر دیدار شما هستیم ❤️\nتیم پت‌کلینیک`,
      });
    }
    setTrackingCode(code);
    setLoading(false);
  };

  const [calendarMonth, setCalendarMonth] = useState(new Date());

  const today = startOfDay(new Date());
  const monthStart = startOfMonth(calendarMonth);
  const monthEnd = endOfMonth(calendarMonth);
  const daysInMonth = eachDayOfInterval({ start: monthStart, end: monthEnd });
  // day of week for first day (0=Sun ... 6=Sat), convert to RTL start (Sat=0)
  const firstDayOffset = (getDay(monthStart) + 1) % 7;

  // Shamsi (Jalali) conversion
  const toJalali = (date) => {
    const g = [date.getFullYear(), date.getMonth() + 1, date.getDate()];
    let jy = g[0] - 1600,
      jm = 0,
      jd = 0;
    let gy = g[0] - 1600,
      gm = g[1] - 1,
      gd = g[2] - 1;
    let gDayNo =
      365 * gy +
      Math.floor((gy + 3) / 4) -
      Math.floor((gy + 99) / 100) +
      Math.floor((gy + 399) / 400);
    const gDays = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
    if (gy % 4 === 0 && (gy % 100 !== 0 || gy % 400 === 0)) gDays[1] = 29;
    for (let i = 0; i < gm; i++) gDayNo += gDays[i];
    gDayNo += gd;
    let jDayNo = gDayNo - 79;
    const j_np = Math.floor(jDayNo / 12053);
    jDayNo %= 12053;
    jy = 979 + 33 * j_np + 4 * Math.floor(jDayNo / 1461);
    jDayNo %= 1461;
    if (jDayNo >= 366) {
      jy += Math.floor((jDayNo - 1) / 365);
      jDayNo = (jDayNo - 1) % 365;
    }
    const jDays = [31, 31, 31, 31, 31, 31, 30, 30, 30, 30, 30, 29];
    for (jm = 0; jm < 11 && jDayNo >= jDays[jm]; jm++) jDayNo -= jDays[jm];
    jd = jDayNo + 1;
    return { jy, jm, jd };
  };

  const shamsiMonthNames = [
    "فروردین",
    "اردیبهشت",
    "خرداد",
    "تیر",
    "مرداد",
    "شهریور",
    "مهر",
    "آبان",
    "آذر",
    "دی",
    "بهمن",
    "اسفند",
  ];
  const { jy: curJY, jm: curJM } = toJalali(calendarMonth);
  const persianDays = ["ش", "ی", "د", "س", "چ", "پ", "ج"];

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
            نوبت شما ثبت شد!
          </h2>
          <p className="text-gray-400 mb-8 text-sm leading-6">
            کد رهگیری زیر را ذخیره کنید تا بتوانید وضعیت نوبت را دنبال کنید.
          </p>

          <div className="bg-gradient-to-br from-[#9B72CF] via-[#C084BE] to-[#E879A8] rounded-3xl p-8 mb-8 shadow-2xl shadow-purple-400/20">
            <p className="text-white/70 text-xs mb-3 font-medium">
              کد رهگیری نوبت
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
              پیگیری نوبت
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

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-3xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <span className="text-[#9B72CF] text-sm font-semibold">
            نوبت‌دهی آنلاین
          </span>
          <h1 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            رزرو نوبت دامپزشکی
          </h1>
          <p className="text-gray-400">در سه مرحله ساده نوبت خود را ثبت کنید</p>
        </motion.div>

        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-12">
          {[1, 2, 3].map((s) => (
            <React.Fragment key={s}>
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold transition-all ${
                  step >= s
                    ? "bg-gradient-to-r from-[#9B72CF] to-[#C084BE] text-white shadow-lg shadow-purple-400/20"
                    : "bg-gray-100 text-gray-400"
                }`}
              >
                {s}
              </div>
              {s < 3 && (
                <div
                  className={`w-16 sm:w-24 h-1 rounded-full transition-all ${
                    step > s
                      ? "bg-gradient-to-r from-[#9B72CF] to-[#C084BE]"
                      : "bg-gray-100"
                  }`}
                />
              )}
            </React.Fragment>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Service */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-3xl border border-gray-100 p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                انتخاب خدمت
              </h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                {services.map((s) => {
                  const Icon = s.icon;
                  return (
                    <button
                      key={s.value}
                      onClick={() => setForm({ ...form, service: s.value })}
                      className={`p-5 rounded-2xl border-2 transition-all text-center ${
                        form.service === s.value
                          ? "border-[#9B72CF] bg-[#9B72CF]/5 shadow-lg"
                          : "border-gray-100 hover:border-purple-200 hover:shadow-sm"
                      }`}
                    >
                      <div
                        className={`w-12 h-12 rounded-xl bg-gradient-to-br ${s.color} flex items-center justify-center mx-auto mb-3`}
                      >
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <p className="text-sm font-semibold text-gray-800">
                        {s.label}
                      </p>
                    </button>
                  );
                })}
              </div>

              <h2 className="text-xl font-bold text-gray-900 mt-10 mb-6">
                نوع حیوان
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
                {petTypes.map((p) => (
                  <button
                    key={p.value}
                    onClick={() => setForm({ ...form, pet_type: p.value })}
                    className={`p-4 rounded-2xl border-2 transition-all text-center ${
                      form.pet_type === p.value
                        ? "border-[#9B72CF] bg-[#9B72CF]/5 shadow-lg"
                        : "border-gray-100 hover:border-purple-200"
                    }`}
                  >
                    <span className="text-2xl block mb-1">{p.emoji}</span>
                    <p className="text-xs font-medium text-gray-600">
                      {p.label}
                    </p>
                  </button>
                ))}
              </div>

              <button
                onClick={() => setStep(2)}
                disabled={!form.service || !form.pet_type}
                className="w-full mt-8 bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] disabled:from-gray-200 disabled:to-gray-200 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-purple-400/20"
              >
                مرحله بعد
              </button>
            </motion.div>
          )}

          {/* Step 2: Date & Time */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-3xl border border-gray-100 p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Calendar className="w-5 h-5 text-[#9B72CF]" />
                انتخاب تاریخ
              </h2>

              {/* Mini Calendar */}
              <div className="bg-gray-50 rounded-xl p-3 mb-6 max-w-xs mx-auto">
                {/* Month nav */}
                <div className="flex items-center justify-between mb-4">
                  <button
                    onClick={() =>
                      setCalendarMonth(addMonths(calendarMonth, 1))
                    }
                    className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  </button>
                  <span className="text-sm font-bold text-gray-800">
                    {shamsiMonthNames[curJM]} {curJY.toLocaleString("fa-IR")}
                  </span>
                  <button
                    onClick={() =>
                      setCalendarMonth(subMonths(calendarMonth, 1))
                    }
                    className="p-1.5 rounded-lg hover:bg-gray-200 transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4 text-gray-500" />
                  </button>
                </div>
                {/* Day headers */}
                <div className="grid grid-cols-7 mb-2">
                  {persianDays.map((d) => (
                    <div
                      key={d}
                      className="text-center text-[11px] font-semibold text-gray-400 py-1"
                    >
                      {d}
                    </div>
                  ))}
                </div>
                {/* Days grid */}
                <div className="grid grid-cols-7 gap-1">
                  {Array(firstDayOffset)
                    .fill(null)
                    .map((_, i) => (
                      <div key={`e-${i}`} />
                    ))}
                  {daysInMonth.map((day) => {
                    const dateStr = format(day, "yyyy-MM-dd");
                    const isPast = isBefore(day, today);
                    const isSelected = form.date === dateStr;
                    return (
                      <motion.button
                        key={dateStr}
                        whileTap={{ scale: 0.9 }}
                        onClick={() =>
                          !isPast && setForm({ ...form, date: dateStr })
                        }
                        disabled={isPast}
                        className={`aspect-square rounded-lg text-xs font-medium transition-all flex items-center justify-center
                          ${isPast ? "text-gray-300 cursor-not-allowed" : ""}
                          ${isSelected ? "bg-gradient-to-br from-[#9B72CF] to-[#C084BE] text-white shadow-md shadow-purple-400/30 scale-105" : ""}
                          ${!isPast && !isSelected ? "text-gray-700 hover:bg-purple-100 hover:text-[#9B72CF]" : ""}
                        `}
                      >
                        {toJalali(day).jd.toLocaleString("fa-IR")}
                      </motion.button>
                    );
                  })}
                </div>
              </div>

              <h2 className="text-xl font-bold text-gray-900 mb-5 flex items-center gap-2">
                <Clock className="w-5 h-5 text-[#9B72CF]" />
                انتخاب ساعت
              </h2>
              <div className="grid grid-cols-3 sm:grid-cols-6 gap-2">
                {timeSlots.map((t) => (
                  <motion.button
                    key={t}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setForm({ ...form, time: t })}
                    className={`py-3 rounded-xl text-sm font-medium transition-all ${
                      form.time === t
                        ? "bg-gradient-to-r from-[#9B72CF] to-[#C084BE] text-white shadow-lg shadow-purple-400/20"
                        : "bg-gray-50 text-gray-600 hover:bg-purple-50 hover:text-[#9B72CF]"
                    }`}
                  >
                    {t}
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setStep(1)}
                  className="px-8 py-3.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-all"
                >
                  قبلی
                </button>
                <button
                  onClick={() => setStep(3)}
                  disabled={!form.date || !form.time}
                  className="flex-1 bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] disabled:from-gray-200 disabled:to-gray-200 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-purple-400/20"
                >
                  مرحله بعد
                </button>
              </div>
            </motion.div>
          )}

          {/* Step 3: Info */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              className="bg-white rounded-3xl border border-gray-100 p-8"
            >
              <h2 className="text-xl font-bold text-gray-900 mb-6">
                اطلاعات شما
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    <PawPrint className="w-4 h-4 inline ml-1 text-[#9B72CF]" />
                    نام حیوان
                  </label>
                  <input
                    type="text"
                    required
                    value={form.pet_name}
                    onChange={(e) =>
                      setForm({ ...form, pet_name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm"
                    placeholder="مثلاً: شاپرک"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    <User className="w-4 h-4 inline ml-1 text-[#9B72CF]" />
                    نام صاحب حیوان
                  </label>
                  <input
                    type="text"
                    required
                    value={form.owner_name}
                    onChange={(e) =>
                      setForm({ ...form, owner_name: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm"
                    placeholder="نام و نام خانوادگی"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    <Phone className="w-4 h-4 inline ml-1 text-[#9B72CF]" />
                    شماره تماس
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) =>
                      setForm({ ...form, phone: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm"
                    placeholder="۰۹۱۲۳۴۵۶۷۸۹"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    ایمیل (برای دریافت تأییدیه - اختیاری)
                  </label>
                  <input
                    type="email"
                    value={form.email}
                    onChange={(e) =>
                      setForm({ ...form, email: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm"
                    placeholder="example@email.com"
                    dir="ltr"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-2">
                    توضیحات (اختیاری)
                  </label>
                  <textarea
                    rows={3}
                    value={form.notes}
                    onChange={(e) =>
                      setForm({ ...form, notes: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm resize-none"
                    placeholder="توضیحات اضافی در مورد وضعیت حیوان..."
                  />
                </div>
              </div>

              <div className="flex gap-3 mt-8">
                <button
                  onClick={() => setStep(2)}
                  className="px-8 py-3.5 rounded-xl border border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-50 transition-all"
                >
                  قبلی
                </button>
                <button
                  onClick={handleSubmit}
                  disabled={
                    loading || !form.pet_name || !form.owner_name || !form.phone
                  }
                  className="flex-1 bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] disabled:from-gray-200 disabled:to-gray-200 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-purple-400/20 flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      <CheckCircle className="w-4 h-4" />
                      ثبت نوبت
                    </>
                  )}
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
