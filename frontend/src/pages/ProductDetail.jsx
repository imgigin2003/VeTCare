import React from "react";
import { Product } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router-dom";
import { createPageUrl } from "../utils";
import {
  ShoppingCart,
  ArrowRight,
  Star,
  Package,
  Shield,
  Truck,
  Minus,
  Plus,
} from "lucide-react";
import { motion } from "framer-motion";
import { useCart } from "../components/shared/CartContext";

const categoryLabels = {
  food: "غذا",
  medicine: "دارو",
  accessory: "لوازم جانبی",
  hygiene: "بهداشتی",
  supplement: "مکمل",
};

export default function ProductDetail() {
  const urlParams = new URLSearchParams(window.location.search);
  const productId = urlParams.get("id");
  const { addToCart } = useCart();
  const [quantity, setQuantity] = React.useState(1);

  const { data: product, isLoading } = useQuery({
    queryKey: ["product", productId],
    queryFn: () => Product.filter({ id: productId }),
    enabled: !!productId,
    select: (data) => data?.[0],
  });

  if (isLoading) {
    return (
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 animate-pulse">
          <div className="h-[500px] bg-gray-100 rounded-3xl" />
          <div className="space-y-6">
            <div className="h-4 w-20 bg-gray-100 rounded" />
            <div className="h-8 w-2/3 bg-gray-100 rounded" />
            <div className="h-20 w-full bg-gray-100 rounded" />
            <div className="h-10 w-1/3 bg-gray-100 rounded" />
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="text-center py-32">
        <p className="text-gray-400 text-lg">محصول یافت نشد</p>
        <Link
          to={createPageUrl("Shop")}
          className="inline-flex items-center gap-2 mt-4 text-[#0D5C3E] font-semibold text-sm"
        >
          <ArrowRight className="w-4 h-4" />
          بازگشت به فروشگاه
        </Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      addToCart(product);
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      {/* Breadcrumb */}
      <div className="flex items-center gap-2 text-sm text-gray-400 mb-8">
        <Link
          to={createPageUrl("Shop")}
          className="hover:text-[#0D5C3E] transition-colors"
        >
          فروشگاه
        </Link>
        <span>/</span>
        {product.category && <span>{categoryLabels[product.category]}</span>}
        <span>/</span>
        <span className="text-gray-600">{product.title}</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Image */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <div className="rounded-3xl overflow-hidden bg-gray-50 border border-gray-100 shadow-sm">
            {product.image ? (
              <img
                src={product.image}
                alt={product.title}
                className="w-full h-[500px] object-cover"
              />
            ) : (
              <div className="w-full h-[500px] flex items-center justify-center text-gray-200">
                <Package className="w-24 h-24" />
              </div>
            )}
          </div>
        </motion.div>

        {/* Details */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.1 }}
          className="flex flex-col justify-center"
        >
          {product.category && (
            <span className="text-xs text-[#2DA87E] font-semibold mb-2">
              {categoryLabels[product.category]}
            </span>
          )}

          <h1 className="text-3xl font-extrabold text-gray-900 mb-4">
            {product.title}
          </h1>

          {product.featured && (
            <div className="flex items-center gap-1.5 mb-4">
              <Star className="w-4 h-4 text-[#E8A838] fill-[#E8A838]" />
              <span className="text-sm text-[#E8A838] font-medium">
                محصول ویژه
              </span>
            </div>
          )}

          {product.description && (
            <p className="text-gray-400 leading-8 mb-6">
              {product.description}
            </p>
          )}

          <div className="bg-[#F0F7F4] rounded-2xl p-6 mb-6">
            <p className="text-3xl font-extrabold text-[#0D5C3E]">
              {Number(product.price).toLocaleString("fa-IR")}
              <span className="text-base font-normal text-gray-400 mr-2">
                تومان
              </span>
            </p>
            <p className="text-sm text-gray-400 mt-1">
              {product.stock > 0
                ? `${product.stock} عدد موجود در انبار`
                : "ناموجود"}
            </p>
          </div>

          {/* Quantity + Add to Cart */}
          <div className="flex items-center gap-4 mb-8">
            <div className="flex items-center bg-gray-100 rounded-xl overflow-hidden">
              <button
                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                className="px-4 py-3 hover:bg-gray-200 transition-colors"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="px-5 py-3 font-bold text-gray-800 min-w-[50px] text-center">
                {quantity}
              </span>
              <button
                onClick={() => setQuantity(quantity + 1)}
                className="px-4 py-3 hover:bg-gray-200 transition-colors"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
            <button
              onClick={handleAddToCart}
              disabled={product.stock <= 0}
              className="flex-1 bg-[#0D5C3E] hover:bg-[#0a4d33] disabled:bg-gray-300 disabled:cursor-not-allowed text-white py-3.5 rounded-xl font-semibold transition-all shadow-lg shadow-green-900/20 hover:shadow-green-900/30 flex items-center justify-center gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              افزودن به سبد خرید
            </button>
          </div>

          {/* Features */}
          <div className="grid grid-cols-3 gap-4">
            {[
              { icon: Truck, label: "ارسال سریع" },
              { icon: Shield, label: "ضمانت اصالت" },
              { icon: Package, label: "بسته‌بندی عالی" },
            ].map((f, i) => (
              <div
                key={i}
                className="flex flex-col items-center gap-2 p-4 bg-gray-50 rounded-xl border border-gray-100 text-center"
              >
                <f.icon className="w-5 h-5 text-gray-400" />
                <span className="text-xs text-gray-500 font-medium">
                  {f.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
