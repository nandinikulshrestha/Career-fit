
const express = require("express");
const multer = require("multer");

const router = express.Router();

const { protect } = require("../middleware/authMiddleware");

const {
  uploadAndAnalyzeResume,
  getResumeAnalysis
} = require("../controllers/resumeController");

const storage = multer.memoryStorage();

const upload = multer({
  storage,
  limits: {
    fileSize: 5 * 1024 * 1024
  },
  fileFilter: (req, file, callback) => {
    const allowedExtensions = [".pdf", ".docx"];
    const extension = require("path")
      .extname(file.originalname)
      .toLowerCase();

    if (!allowedExtensions.includes(extension)) {
      return callback(
        new Error("Only PDF and DOCX files are allowed.")
      );
    }

    callback(null, true);
  }
});

router.post(
  "/upload",
  protect,
  upload.single("resume"),
  uploadAndAnalyzeResume
);

router.get(
  "/analysis",
  protect,
  getResumeAnalysis
);

module.exports = router;
