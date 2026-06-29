import React, { useState } from "react";
import { Product } from "@/api/entities";
import { UploadFile } from "@/api/integrations";
import { useQueryClient } from "@tanstack/react-query";
import {
  Plus,
  Pencil,
  Trash2,
  X,
  Loader2,
  Package,
  Upload,
} from "lucide-react";

const categoryLabels = {
  food: "غذا",
  medicine: "دارو",
  accessory: "لوازم جانبی",
  hygiene: "بهداشتی",
  supplement: "مکمل",
};

export default function AdminProducts({ products }) {
  const queryClient = useQueryClient();
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState(null);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [form, setForm] = useState({
    title: "",
    price: "",
    description: "",
    image: "",
    stock: "",
    category: "food",
    featured: false,
  });

  const resetForm = () => {
    setForm({
      title: "",
      price: "",
      description: "",
      image: "",
      stock: "",
      category: "food",
      featured: false,
    });
    setEditing(null);
    setShowForm(false);
  };

  const handleEdit = (product) => {
    setForm({
      title: product.title || "",
      price: product.price || "",
      description: product.description || "",
      image: product.image || "",
      stock: product.stock || "",
      category: product.category || "food",
      featured: product.featured || false,
    });
    setEditing(product);
    setShowForm(true);
  };

  const handleImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploading(true);
    const { file_url } = await UploadFile({ file });
    setForm({ ...form, image: file_url });
    setUploading(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    const data = {
      ...form,
      price: Number(form.price),
      stock: Number(form.stock),
    };
    if (editing) {
      await Product.update(editing.id, data);
    } else {
      await Product.create(data);
    }
    queryClient.invalidateQueries({ queryKey: ["admin-products"] });
    resetForm();
    setLoading(false);
  };

  const handleDelete = async (id) => {
    if (!confirm("آیا مطمئن هستید؟")) return;
    await Product.delete(id);
    queryClient.invalidateQueries({ queryKey: ["admin-products"] });
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-extrabold text-gray-900">محصولات</h2>
        <button
          onClick={() => {
            resetForm();
            setShowForm(true);
          }}
          className="bg-[#0D5C3E] hover:bg-[#0a4d33] text-white px-5 py-2.5 rounded-xl text-sm font-semibold transition-all shadow-lg shadow-green-900/20 flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          محصول جدید
        </button>
      </div>

      {/* Form Modal */}
      {showForm && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-8 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg text-gray-900">
                {editing ? "ویرایش محصول" : "محصول جدید"}
              </h3>
              <button
                onClick={resetForm}
                className="p-2 hover:bg-gray-100 rounded-lg"
              >
                <X className="w-5 h-5 text-gray-400" />
              </button>
            </div>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  نام محصول
                </label>
                <input
                  required
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DA87E] focus:ring-2 focus:ring-[#2DA87E]/10 outline-none text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">
                    قیمت (تومان)
                  </label>
                  <input
                    type="number"
                    required
                    value={form.price}
                    onChange={(e) =>
                      setForm({ ...form, price: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DA87E] focus:ring-2 focus:ring-[#2DA87E]/10 outline-none text-sm"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-600 mb-1.5">
                    موجودی
                  </label>
                  <input
                    type="number"
                    value={form.stock}
                    onChange={(e) =>
                      setForm({ ...form, stock: e.target.value })
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DA87E] focus:ring-2 focus:ring-[#2DA87E]/10 outline-none text-sm"
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  دسته‌بندی
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DA87E] focus:ring-2 focus:ring-[#2DA87E]/10 outline-none text-sm"
                >
                  {Object.entries(categoryLabels).map(([val, label]) => (
                    <option key={val} value={val}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  توضیحات
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:border-[#2DA87E] focus:ring-2 focus:ring-[#2DA87E]/10 outline-none text-sm resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1.5">
                  تصویر
                </label>
                <div className="flex items-center gap-3">
                  <label className="flex items-center gap-2 px-4 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-500 hover:bg-gray-50 cursor-pointer transition-all">
                    {uploading ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Upload className="w-4 h-4" />
                    )}
                    آپلود تصویر
                    <input
                      type="file"
                      accept="image/*"
                      onChange={handleImageUpload}
                      className="hidden"
                    />
                  </label>
                  {form.image && (
                    <img
                      src={form.image}
                      alt="preview"
                      className="w-12 h-12 rounded-lg object-cover"
                    />
                  )}
                </div>
              </div>
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.featured}
                  onChange={(e) =>
                    setForm({ ...form, featured: e.target.checked })
                  }
                  className="w-4 h-4 rounded border-gray-300 text-[#0D5C3E] focus:ring-[#2DA87E]"
                />
                <span className="text-sm text-gray-600">محصول ویژه</span>
              </label>
              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#0D5C3E] hover:bg-[#0a4d33] text-white py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2"
              >
                {loading ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : editing ? (
                  "ذخیره تغییرات"
                ) : (
                  "ایجاد محصول"
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Products Table */}
      <div className="bg-white rounded-2xl border border-gray-100 overflow-hidden">
        {products.length === 0 ? (
          <div className="text-center py-16">
            <Package className="w-12 h-12 text-gray-200 mx-auto mb-3" />
            <p className="text-gray-400 text-sm">محصولی وجود ندارد</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    تصویر
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    نام
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    دسته
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    قیمت
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    موجودی
                  </th>
                  <th className="text-right text-xs font-medium text-gray-400 px-6 py-3">
                    عملیات
                  </th>
                </tr>
              </thead>
              <tbody>
                {products.map((p) => (
                  <tr
                    key={p.id}
                    className="border-t border-gray-50 hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="px-6 py-3">
                      {p.image ? (
                        <img
                          src={p.image}
                          alt=""
                          className="w-10 h-10 rounded-lg object-cover"
                        />
                      ) : (
                        <div className="w-10 h-10 rounded-lg bg-gray-100 flex items-center justify-center">
                          <Package className="w-4 h-4 text-gray-300" />
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-3 text-sm font-medium text-gray-800">
                      {p.title}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-500">
                      {categoryLabels[p.category] || p.category}
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-600">
                      {Number(p.price).toLocaleString("fa-IR")} تومان
                    </td>
                    <td className="px-6 py-3 text-sm text-gray-500">
                      {p.stock}
                    </td>
                    <td className="px-6 py-3">
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleEdit(p)}
                          className="p-2 hover:bg-blue-50 rounded-lg text-blue-500 transition-colors"
                        >
                          <Pencil className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDelete(p.id)}
                          className="p-2 hover:bg-red-50 rounded-lg text-red-500 transition-colors"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
