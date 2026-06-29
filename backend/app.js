const path = require("path");
const fs = require("fs");
const express = require("express");
const cors = require("cors");

const productRoutes = require("./routes/products");
const orderRoutes = require("./routes/orders");
const appointmentRoutes = require("./routes/appointments");
const uploadRoutes = require("./routes/upload");
const emailRoutes = require("./routes/email");
const { UPLOAD_DIR } = require("./middleware/upload");

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));
app.use(express.urlencoded({ extended: true }));

// Serve uploaded images.
app.use("/uploads", express.static(UPLOAD_DIR));

// Health check.
app.get("/api/health", (_req, res) => res.json({ status: "ok" }));

// API routes.
app.use("/api/products", productRoutes);
app.use("/api/orders", orderRoutes);
app.use("/api/appointments", appointmentRoutes);
app.use("/api/upload", uploadRoutes);
app.use("/api/email", emailRoutes);

// Optionally serve the built frontend (production / single-service deploy).
const PUBLIC_DIR =
  process.env.PUBLIC_DIR || path.join(__dirname, "..", "frontend", "dist");

if (fs.existsSync(PUBLIC_DIR)) {
  app.use(express.static(PUBLIC_DIR));
  // SPA fallback: send index.html for any non-API GET request.
  app.get(/^(?!\/api|\/uploads).*/, (_req, res) => {
    res.sendFile(path.join(PUBLIC_DIR, "index.html"));
  });
}

// 404 for unmatched API routes.
app.use("/api", (_req, res) => res.status(404).json({ error: "Not found" }));

// Centralized error handler.
// eslint-disable-next-line no-unused-vars
app.use((err, _req, res, _next) => {
  console.error("Server error:", err.message);
  res.status(err.status || 500).json({ error: err.message || "Server error" });
});

module.exports = app;
