const mongoose = require("mongoose");
const { baseSchemaOptions } = require("./baseSchema");

const appointmentSchema = new mongoose.Schema(
  {
    service: {
      type: String,
      enum: [
        "checkup",
        "vaccination",
        "surgery",
        "dental",
        "grooming",
        "lab",
        "emergency",
      ],
      required: true,
    },
    pet_type: {
      type: String,
      enum: ["dog", "cat", "bird", "rabbit", "fish", "reptile", "other"],
      required: true,
    },
    pet_name: { type: String, required: true },
    owner_name: { type: String, required: true },
    phone: { type: String, required: true },
    email: { type: String, default: "" },
    date: { type: String, required: true },
    time: { type: String, required: true },
    notes: { type: String, default: "" },
    status: {
      type: String,
      enum: ["pending", "confirmed", "completed", "cancelled"],
      default: "pending",
    },
    tracking_code: { type: String, index: true },
  },
  baseSchemaOptions,
);

module.exports = mongoose.model("Appointment", appointmentSchema);
