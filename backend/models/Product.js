const mongoose = require("mongoose");
const { baseSchemaOptions } = require("./baseSchema");

const productSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    image: { type: String, default: "" },
    stock: { type: Number, default: 0, min: 0 },
    category: {
      type: String,
      enum: ["food", "medicine", "accessory", "hygiene", "supplement"],
      default: "food",
    },
    featured: { type: Boolean, default: false },
  },
  baseSchemaOptions,
);

module.exports = mongoose.model("Product", productSchema);
