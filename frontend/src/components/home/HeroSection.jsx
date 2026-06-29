import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { Calendar, ShoppingBag, ArrowLeft, Heart } from "lucide-react";
import { motion } from "framer-motion";

export default function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-bl from-[#FDF8FF] via-[#F0EEFF] to-[#EBE4FF] min-h-[85vh] flex items-center">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-[#A78BFA]/10 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 -right-20 w-80 h-80 bg-[#E879A8]/10 rounded-full blur-3xl" />
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-[#93C5FD]/10 rounded-full blur-3xl" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-0 relative z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="inline-flex items-center gap-2 bg-white/80 backdrop-blur-sm rounded-full px-4 py-2 shadow-sm mb-6 border border-[#5B21B6]/10">
              <Heart className="w-4 h-4 text-red-400 fill-red-400" />
              <span className="text-xs font-medium text-[#9B72CF]">
                بیش از ۱۵ سال تجربه مراقبت از حیوانات
              </span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold text-[#1a1a1a] leading-[1.3] mb-6">
              مراقبت
              <span className="bg-gradient-to-l from-[#9B72CF] via-[#C084BE] to-[#E879A8] bg-clip-text text-transparent">
                {" "}
                حرفه‌ای{" "}
              </span>
              <br />
              از بهترین دوست شما
            </h1>

            <p className="text-gray-500 text-lg leading-8 mb-8 max-w-md">
              تیم متخصص ما با عشق و تعهد، بهترین خدمات دامپزشکی را برای حیوانات
              خانگی شما ارائه می‌دهد.
            </p>

            <div className="flex flex-wrap gap-3">
              <Link
                to={createPageUrl("Appointment")}
                className="group bg-gradient-to-r from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] text-white px-7 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-xl shadow-purple-400/20 hover:shadow-purple-400/30 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                رزرو نوبت آنلاین
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <Link
                to={createPageUrl("Shop")}
                className="bg-white hover:bg-purple-50/50 text-[#9B72CF] px-7 py-3.5 rounded-2xl text-sm font-semibold transition-all duration-300 shadow-lg border border-purple-100 hover:-translate-y-0.5 flex items-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                فروشگاه محصولات
              </Link>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-8 mt-12 pt-8 border-t border-gray-200/50">
              {[
                { value: "۱۵+", label: "سال تجربه" },
                { value: "۵۰۰۰+", label: "حیوان درمان شده" },
                { value: "۹۸٪", label: "رضایت مشتریان" },
              ].map((stat, i) => (
                <div key={i}>
                  <p className="text-2xl font-extrabold text-[#9B72CF]">
                    {stat.value}
                  </p>
                  <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hidden lg:block"
          >
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-br from-[#A78BFA]/15 to-[#E879A8]/15 rounded-[2rem] blur-2xl" />
              <div className="relative rounded-[2rem] overflow-hidden shadow-2xl shadow-purple-900/10 border border-white/50">
                <img
                  src="https://images.unsplash.com/photo-1587300003388-59208cc962cb?w=700&h=800&fit=crop&crop=faces"
                  alt="Dog"
                  className="w-full h-[550px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#9B72CF]/30 via-transparent to-transparent" />
              </div>

              {/* Floating Card */}
              <div className="absolute -bottom-6 -right-6 bg-white rounded-2xl shadow-xl p-4 border border-gray-100 animate-bounce-slow">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-[#E879A8]/10 flex items-center justify-center">
                    <Heart className="w-5 h-5 text-[#E879A8]" />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-gray-800">
                      مراقبت ۲۴/۷
                    </p>
                    <p className="text-xs text-gray-400">اورژانس دامپزشکی</p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
