import React, { useState } from "react";
import { Product } from "@/api/entities";
import { useQuery } from "@tanstack/react-query";
import { Search, SlidersHorizontal } from "lucide-react";
import { motion } from "framer-motion";
import ProductCard from "../components/shop/ProductCard";
import { useCart } from "../components/shared/CartContext";

const categories = [
  { value: "all", label: "همه" },
  { value: "food", label: "غذا" },
  { value: "medicine", label: "دارو" },
  { value: "accessory", label: "لوازم جانبی" },
  { value: "hygiene", label: "بهداشتی" },
  { value: "supplement", label: "مکمل" },
];

export default function Shop() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const { addToCart } = useCart();

  const { data: products, isLoading } = useQuery({
    queryKey: ["products"],
    queryFn: () => Product.list("-created_date"),
    initialData: [],
  });

  const filtered = products.filter((p) => {
    const matchSearch = p.title?.toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "all" || p.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-bl from-[#F0EEFF] to-[#F4F0FF] py-16 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <span className="text-[#C084BE] text-sm font-semibold">
              فروشگاه آنلاین
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-gray-900 mt-3 mb-5">
              محصولات حیوانات خانگی
            </h1>
            <p className="text-gray-400 max-w-lg mx-auto">
              بهترین محصولات غذایی، بهداشتی و درمانی برای حیوانات خانگی شما
            </p>
          </motion.div>
        </div>
      </section>

      {/* Filters */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 -mt-8">
        <div className="bg-white rounded-2xl shadow-lg shadow-gray-100 border border-gray-100 p-5 flex flex-col sm:flex-row gap-4 items-center">
          <div className="relative flex-1 w-full">
            <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-300" />
            <input
              type="text"
              placeholder="جستجوی محصول..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pr-11 pl-4 py-3 rounded-xl border border-gray-200 focus:border-[#9B72CF] focus:ring-2 focus:ring-[#9B72CF]/10 outline-none text-sm transition-all"
            />
          </div>
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto pb-1">
            <SlidersHorizontal className="w-4 h-4 text-gray-300 flex-shrink-0" />
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setCategory(cat.value)}
                className={`px-4 py-2 rounded-xl text-xs font-medium whitespace-nowrap transition-all ${
                  category === cat.value
                    ? "bg-gradient-to-r from-[#9B72CF] to-[#C084BE] text-white shadow-lg shadow-purple-400/20"
                    : "bg-gray-100 text-gray-500 hover:bg-gray-200"
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        {isLoading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array(8)
              .fill(0)
              .map((_, i) => (
                <div
                  key={i}
                  className="bg-white rounded-2xl border border-gray-100 overflow-hidden animate-pulse"
                >
                  <div className="h-56 bg-gray-100" />
                  <div className="p-5 space-y-3">
                    <div className="h-3 w-16 bg-gray-100 rounded" />
                    <div className="h-4 w-3/4 bg-gray-100 rounded" />
                    <div className="h-5 w-1/2 bg-gray-100 rounded" />
                  </div>
                </div>
              ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg">محصولی یافت نشد</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {filtered.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <ProductCard product={product} onAddToCart={addToCart} />
              </motion.div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
