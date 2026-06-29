const express = require("express");
const { upload } = require("../middleware/upload");

const router = express.Router();

// POST /api/upload  (multipart/form-data, field name: "file")
// Mirrors base44's integrations.Core.UploadFile -> { file_url }
router.post("/", upload.single("file"), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: "No file uploaded" });
  }
  const fileUrl = `${req.protocol}://${req.get("host")}/uploads/${req.file.filename}`;
  res.status(201).json({ file_url: fileUrl });
});

module.exports = router;
