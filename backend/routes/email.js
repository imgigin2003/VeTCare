const express = require("express");

const router = express.Router();

// POST /api/email
// Mock email endpoint — mirrors base44's integrations.Core.SendEmail.
// This demo app does not wire a real SMTP provider; it just logs the
// message so confirmation flows (orders / appointments) keep working.
router.post("/", (req, res) => {
  const { to, subject } = req.body || {};
  console.log(`📧 [mock email] to: ${to || "—"} | subject: ${subject || "—"}`);
  res.json({ success: true });
});

module.exports = router;
