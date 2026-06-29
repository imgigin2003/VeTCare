import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { ShoppingCart, ArrowLeft, Star } from "lucide-react";
import { motion } from "framer-motion";

export default function FeaturedProducts({ products, onAddToCart }) {
  if (!products || products.length === 0) return null;

  return (
    <section className="py-24 px-4 sm:px-6 bg-gradient-to-b from-[#F8F4FF] to-[#F0F4FF]/50">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="text-[#C084BE] text-sm font-semibold tracking-wide">
            فروشگاه
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-gray-900 mt-3 mb-4">
            محصولات منتخب
          </h2>
          <p className="text-gray-400 max-w-lg mx-auto">
            بهترین محصولات برای مراقبت و تغذیه حیوانات خانگی شما
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {products.slice(0, 4).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1"
            >
              <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
                <div className="relative h-52 overflow-hidden bg-gray-50">
                  {product.image ? (
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-300">
                      <ShoppingCart className="w-12 h-12" />
                    </div>
                  )}
                  {product.featured && (
                    <span className="absolute top-3 right-3 bg-gradient-to-r from-[#A78BFA] to-[#E879A8] text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 fill-white" />
                      ویژه
                    </span>
                  )}
                </div>
              </Link>
              <div className="p-5">
                <p className="text-xs text-gray-400 mb-1.5">
                  {product.category === "food" && "غذا"}
                  {product.category === "medicine" && "دارو"}
                  {product.category === "accessory" && "لوازم جانبی"}
                  {product.category === "hygiene" && "بهداشتی"}
                  {product.category === "supplement" && "مکمل"}
                </p>
                <h3 className="font-bold text-gray-900 mb-3 line-clamp-1">
                  {product.title}
                </h3>
                <div className="flex items-center justify-between">
                  <p className="text-[#8B5CF6] font-extrabold text-lg">
                    {Number(product.price).toLocaleString("fa-IR")}
                    <span className="text-xs font-normal text-gray-400 mr-1">
                      تومان
                    </span>
                  </p>
                  <button
                    onClick={() => onAddToCart(product)}
                    className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#9B72CF] to-[#C084BE] hover:from-[#8B5CF6] hover:to-[#B872B8] text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg shadow-purple-400/20"
                  >
                    <ShoppingCart className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            to={createPageUrl("Shop")}
            className="inline-flex items-center gap-2 bg-white border border-gray-200 hover:border-[#9B72CF]/40 px-7 py-3 rounded-2xl text-sm font-semibold text-[#8B5CF6] transition-all hover:shadow-lg group"
          >
            مشاهده همه محصولات
            <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
