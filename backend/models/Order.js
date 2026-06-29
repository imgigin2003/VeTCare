const mongoose = require("mongoose");
const { baseSchemaOptions } = require("./baseSchema");

const orderItemSchema = new mongoose.Schema(
  {
    product_id: String,
    title: String,
    price: Number,
    image: String,
    quantity: { type: Number, default: 1 },
  },
  { _id: false },
);

const orderSchema = new mongoose.Schema(
  {
    items: { type: [orderItemSchema], default: [] },
    total: { type: Number, default: 0 },
    customer_name: { type: String, required: true },
    customer_phone: { type: String, required: true },
    customer_address: { type: String, default: "" },
    customer_email: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "paid", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
    // Mock payment reference — no real gateway is used in this demo.
    payment_authority: { type: String, default: "" },
    tracking_code: { type: String, index: true },
  },
  baseSchemaOptions,
);

module.exports = mongoose.model("Order", orderSchema);
