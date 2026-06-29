import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import {
  Stethoscope,
  Syringe,
  Scissors,
  Heart,
  TestTubes,
  Sparkles,
  ArrowLeft,
} from "lucide-react";
import { motion } from "framer-motion";

const services = [
  {
    icon: Stethoscope,
    title: "معاینه عمومی",
    desc: "بررسی کامل سلامت حیوان خانگی شما",
    color: "from-blue-500/10 to-blue-600/5",
    iconColor: "text-blue-600",
  },
  {
    icon: Syringe,
    title: "واکسیناسیون",
    desc: "برنامه واکسیناسیون منظم و به‌روز",
    color: "from-green-500/10 to-green-600/5",
    iconColor: "text-green-600",
  },
  {
    icon: Scissors,
    title: "جراحی",
    desc: "جراحی‌های تخصصی با تجهیزات مدرن",
    color: "from-purple-500/10 to-purple-600/5",
    iconColor: "text-purple-600",
  },
  {
    icon: Heart,
    title: "دندانپزشکی",
    desc: "مراقبت از دهان و دندان حیوانات",
    color: "from-red-500/10 to-red-600/5",
    iconColor: "text-red-500",
  },
  {
    icon: Sparkles,
    title: "آرایش و بهداشت",
    desc: "خدمات گرومینگ حرفه‌ای",
    color: "from-amber-500/10 to-amber-600/5",
    iconColor: "text-amber-600",
  },
  {
    icon: TestTubes,
    title: "آزمایشگاه",
    desc: "تست‌های تشخیصی پیشرفته",
    color: "from-cyan-500/10 to-cyan-600/5",
    iconColor: "text-cyan-600",
  },
];

export default function ServicesPreview() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#9B72CF] text-sm font-semibold tracking-wide">
            خدمات ما
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            خدمات تخصصی دامپزشکی
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            ارائه جامع‌ترین خدمات دامپزشکی با بالاترین کیفیت و جدیدترین تجهیزات
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08 }}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-[#C084BE]/30 hover:shadow-xl hover:shadow-purple-300/10 transition-all duration-500 hover:-translate-y-1 cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform duration-300`}
                >
                  <Icon className={`w-6 h-6 ${service.iconColor}`} />
                </div>
                <h3 className="font-bold text-gray-900 text-lg mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-400 leading-6">
                  {service.desc}
                </p>
              </motion.div>
            );
          })}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to={createPageUrl("Services")}
            className="inline-flex items-center gap-2 text-[#9B72CF] font-semibold text-sm hover:gap-3 transition-all group"
          >
            مشاهده همه خدمات
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
