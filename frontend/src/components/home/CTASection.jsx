import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { Calendar, Phone, ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";

export default function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative rounded-[2rem] overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#7C4FC4] via-[#9B72CF] to-[#C084BE]" />
          <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1450778869180-cfd0620544af?w=1200')] bg-cover bg-center opacity-10" />

          <div className="relative z-10 p-10 sm:p-16 text-center">
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-4 leading-relaxed">
              همین حالا برای حیوان خانگی‌تان
              <br />
              نوبت رزرو کنید
            </h2>
            <p className="text-white/60 text-lg mb-10 max-w-lg mx-auto">
              با رزرو آنلاین، بدون نوبت و معطلی در سریع‌ترین زمان ممکن ویزیت
              شوید
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                to={createPageUrl("Appointment")}
                className="group bg-white text-[#0D5C3E] px-8 py-4 rounded-2xl text-sm font-bold transition-all duration-300 shadow-xl hover:shadow-2xl hover:-translate-y-0.5 flex items-center gap-2"
              >
                <Calendar className="w-4 h-4" />
                رزرو نوبت آنلاین
                <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              </Link>
              <a
                href="tel:02112345678"
                className="bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl text-sm font-semibold transition-all duration-300 border border-white/20 flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                تماس: ۰۲۱-۱۲۳۴۵۶۷۸
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
