import React from "react";
import { Link } from "react-router-dom";
import { createPageUrl } from "../../utils";
import { ShoppingCart, Star } from "lucide-react";

const categoryLabels = {
  food: "غذا",
  medicine: "دارو",
  accessory: "لوازم جانبی",
  hygiene: "بهداشتی",
  supplement: "مکمل",
};

export default function ProductCard({ product, onAddToCart }) {
  return (
    <div className="group bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 hover:-translate-y-1">
      <Link to={createPageUrl(`ProductDetail?id=${product.id}`)}>
        <div className="relative h-56 overflow-hidden bg-gray-50">
          {product.image ? (
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-200">
              <ShoppingCart className="w-16 h-16" />
            </div>
          )}
          {product.featured && (
            <span className="absolute top-3 right-3 bg-[#E8A838] text-white text-[10px] font-bold px-3 py-1 rounded-full flex items-center gap-1">
              <Star className="w-3 h-3 fill-white" />
              ویژه
            </span>
          )}
          {product.stock <= 0 && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white text-gray-800 text-sm font-bold px-4 py-2 rounded-xl">
                ناموجود
              </span>
            </div>
          )}
        </div>
      </Link>

      <div className="p-5">
        {product.category && (
          <p className="text-xs text-gray-400 mb-1.5">
            {categoryLabels[product.category] || product.category}
          </p>
        )}
        <h3 className="font-bold text-gray-900 mb-2 line-clamp-1">
          {product.title}
        </h3>
        {product.description && (
          <p className="text-xs text-gray-400 line-clamp-2 mb-3 leading-5">
            {product.description}
          </p>
        )}
        <div className="flex items-center justify-between">
          <p className="text-[#5B21B6] font-extrabold text-lg">
            {Number(product.price).toLocaleString("fa-IR")}
            <span className="text-xs font-normal text-gray-400 mr-1">
              تومان
            </span>
          </p>
          <button
            onClick={() => onAddToCart(product)}
            disabled={product.stock <= 0}
            className="w-10 h-10 rounded-xl bg-[#5B21B6] hover:bg-[#4C1D95] disabled:bg-gray-200 disabled:cursor-not-allowed text-white flex items-center justify-center transition-all hover:scale-105 shadow-lg shadow-purple-900/20"
          >
            <ShoppingCart className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
