import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  ShoppingCart,
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ShoppingBag,
  ArrowRight,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { useCart } from "../components/shared/CartContext";

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();

  return (
    <div className="min-h-screen py-12 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            سبد خرید
          </h1>
          <p className="text-gray-400 mb-10">
            {cart.length > 0
              ? `${cart.length} محصول در سبد خرید شما`
              : "سبد خرید شما خالی است"}
          </p>
        </motion.div>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-20"
          >
            <ShoppingCart className="w-20 h-20 text-gray-200 mx-auto mb-6" />
            <p className="text-gray-400 text-lg mb-6">
              هنوز محصولی به سبد خرید اضافه نکرده‌اید
            </p>
            <Link
              to={createPageUrl("Shop")}
              className="inline-flex items-center gap-2 bg-[#0D5C3E] text-white px-7 py-3 rounded-xl font-semibold text-sm hover:bg-[#0a4d33] transition-all shadow-lg"
            >
              <ShoppingBag className="w-4 h-4" />
              رفتن به فروشگاه
            </Link>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-4">
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={item.product_id}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="bg-white rounded-2xl border border-gray-100 p-5 flex gap-5"
                  >
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gray-50 flex-shrink-0">
                      {item.image ? (
                        <img
                          src={item.image}
                          alt={item.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-gray-200">
                          <ShoppingBag className="w-8 h-8" />
                        </div>
                      )}
                    </div>

                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h3 className="font-bold text-gray-900">
                          {item.title}
                        </h3>
                        <p className="text-sm text-[#0D5C3E] font-semibold mt-1">
                          {Number(item.price).toLocaleString("fa-IR")} تومان
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        <div className="flex items-center bg-gray-100 rounded-lg overflow-hidden">
                          <button
                            onClick={() =>
                              updateQuantity(item.product_id, item.quantity - 1)
                            }
                            className="px-3 py-2 hover:bg-gray-200 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-3 py-2 font-bold text-sm min-w-[36px] text-center">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() =>
                              updateQuantity(item.product_id, item.quantity + 1)
                            }
                            className="px-3 py-2 hover:bg-gray-200 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <button
                          onClick={() => removeFromCart(item.product_id)}
                          className="p-2 text-red-400 hover:text-red-600 hover:bg-red-50 rounded-lg transition-all"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <div className="flex flex-col justify-center items-end">
                      <p className="font-extrabold text-gray-900 text-lg">
                        {(item.price * item.quantity).toLocaleString("fa-IR")}
                      </p>
                      <p className="text-xs text-gray-400">تومان</p>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div>
              <div className="bg-white rounded-2xl border border-gray-100 p-6 sticky top-24">
                <h3 className="font-bold text-gray-900 mb-6">خلاصه سفارش</h3>
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">تعداد محصولات</span>
                    <span className="font-medium">{cart.length}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">مجموع</span>
                    <span className="font-medium">
                      {totalPrice.toLocaleString("fa-IR")} تومان
                    </span>
                  </div>
                  <div className="border-t border-gray-100 pt-3">
                    <div className="flex justify-between">
                      <span className="font-bold text-gray-900">
                        قابل پرداخت
                      </span>
                      <span className="font-extrabold text-[#0D5C3E] text-lg">
                        {totalPrice.toLocaleString("fa-IR")} تومان
                      </span>
                    </div>
                  </div>
                </div>

                <Link
                  to={createPageUrl("Checkout")}
                  className="w-full bg-[#0D5C3E] hover:bg-[#0a4d33] text-white py-3.5 rounded-xl font-semibold text-sm transition-all shadow-lg shadow-green-900/20 flex items-center justify-center gap-2"
                >
                  ادامه خرید
                  <ArrowLeft className="w-4 h-4" />
                </Link>

                <Link
                  to={createPageUrl("Shop")}
                  className="w-full mt-3 block text-center text-sm text-gray-400 hover:text-[#0D5C3E] transition-colors"
                >
                  <span className="flex items-center justify-center gap-1">
                    <ArrowRight className="w-3 h-3" />
                    ادامه خرید از فروشگاه
                  </span>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
