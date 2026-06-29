import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  Stethoscope,
  Syringe,
  Scissors,
  Heart,
  TestTubes,
  Sparkles,
  AlertTriangle,
  Calendar,
  ArrowLeft,
  CheckCircle2,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Stethoscope,
    title: "معاینه عمومی",
    desc: "بررسی جامع وضعیت سلامت حیوان خانگی شما شامل معاینه فیزیکی کامل، بررسی علائم حیاتی، وزن‌کشی و مشاوره تغذیه‌ای.",
    features: [
      "معاینه فیزیکی کامل",
      "بررسی علائم حیاتی",
      "مشاوره تغذیه",
      "صدور کارنامه سلامت",
    ],
    color: "from-blue-500 to-blue-600",
    bgColor: "bg-blue-50",
    iconColor: "text-blue-600",
  },
  {
    icon: Syringe,
    title: "واکسیناسیون",
    desc: "برنامه واکسیناسیون جامع و منظم برای انواع حیوانات خانگی با واکسن‌های معتبر و باکیفیت.",
    features: [
      "واکسن‌های اصل و معتبر",
      "برنامه‌ریزی منظم",
      "یادآوری نوبت بعدی",
      "دفترچه واکسیناسیون",
    ],
    color: "from-green-500 to-green-600",
    bgColor: "bg-green-50",
    iconColor: "text-green-600",
  },
  {
    icon: Scissors,
    title: "جراحی",
    desc: "انجام انواع جراحی‌های نرم و سخت با تجهیزات پیشرفته و تیم متخصص. شامل عقیم‌سازی، جراحی ارتوپدی و...",
    features: [
      "اتاق عمل مجهز",
      "بیهوشی ایمن",
      "مراقبت پس از عمل",
      "تیم جراحی مجرب",
    ],
    color: "from-purple-500 to-purple-600",
    bgColor: "bg-purple-50",
    iconColor: "text-purple-600",
  },
  {
    icon: Heart,
    title: "دندانپزشکی",
    desc: "خدمات جامع دندانپزشکی شامل جرمگیری، کشیدن دندان، درمان بیماری‌های لثه و بررسی سلامت دهان.",
    features: [
      "جرمگیری حرفه‌ای",
      "درمان بیماری لثه",
      "کشیدن دندان",
      "آموزش مراقبت دندان",
    ],
    color: "from-red-500 to-red-600",
    bgColor: "bg-red-50",
    iconColor: "text-red-500",
  },
  {
    icon: Sparkles,
    title: "آرایش و بهداشت",
    desc: "خدمات حرفه‌ای گرومینگ شامل شستشو، کوتاه کردن مو، ناخن‌گیری و مراقبت از پوست و مو.",
    features: ["حمام تخصصی", "کوتاهی مو", "ناخن‌گیری", "تمیز کردن گوش"],
    color: "from-amber-500 to-amber-600",
    bgColor: "bg-amber-50",
    iconColor: "text-amber-600",
  },
  {
    icon: TestTubes,
    title: "آزمایشگاه",
    desc: "تست‌های تشخیصی پیشرفته شامل آزمایش خون، ادرار، رادیولوژی و سونوگرافی.",
    features: [
      "آزمایش خون کامل",
      "رادیولوژی دیجیتال",
      "سونوگرافی",
      "جواب سریع",
    ],
    color: "from-cyan-500 to-cyan-600",
    bgColor: "bg-cyan-50",
    iconColor: "text-cyan-600",
  },
  {
    icon: AlertTriangle,
    title: "اورژانس",
    desc: "خدمات اورژانسی ۲۴ ساعته برای مواقع حساس و بحرانی. تیم ما همیشه آماده کمک است.",
    features: ["دسترسی ۲۴/۷", "پاسخ سریع", "تجهیزات اورژانسی", "بستری فوری"],
    color: "from-orange-500 to-orange-600",
    bgColor: "bg-orange-50",
    iconColor: "text-orange-600",
  },
];

export default function Services() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#F0F7F4] to-[#FDFBF7] py-20 px-4 sm:px-6">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[#2DA87E] text-sm font-semibold">
              خدمات دامپزشکی
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-3 mb-5 leading-relaxed">
              خدمات تخصصی ما
            </h1>
            <p className="text-gray-400 text-lg max-w-2xl mx-auto leading-8">
              ما با بهره‌گیری از جدیدترین تجهیزات و تیم متخصص، کامل‌ترین خدمات
              دامپزشکی را ارائه می‌دهیم.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Services */}
      <section className="py-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto space-y-8">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="bg-white rounded-3xl border border-gray-100 p-8 sm:p-10 hover:shadow-xl hover:shadow-gray-100 transition-all duration-500 group"
              >
                <div className="flex flex-col lg:flex-row gap-8 items-start">
                  <div
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center flex-shrink-0 shadow-lg group-hover:scale-110 transition-transform duration-300`}
                  >
                    <Icon className="w-7 h-7 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-900 mb-3">
                      {service.title}
                    </h3>
                    <p className="text-gray-400 leading-7 mb-5">
                      {service.desc}
                    </p>
                    <div className="grid grid-cols-2 gap-2.5">
                      {service.features.map((f, j) => (
                        <div
                          key={j}
                          className="flex items-center gap-2 text-sm text-gray-500"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#2DA87E] flex-shrink-0" />
                          {f}
                        </div>
                      ))}
                    </div>
                  </div>
                  <Link
                    to={createPageUrl("Appointment")}
                    className="flex-shrink-0 bg-[#0D5C3E]/5 hover:bg-[#0D5C3E] text-[#0D5C3E] hover:text-white px-6 py-3 rounded-xl text-sm font-semibold transition-all duration-300 flex items-center gap-2"
                  >
                    <Calendar className="w-4 h-4" />
                    رزرو نوبت
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
