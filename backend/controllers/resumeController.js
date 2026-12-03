
const fs = require("fs");
const path = require("path");
const pdfParse = require("pdf-parse");
const mammoth = require("mammoth");

const Resume = require("../models/Resume");
const ResumeAnalysis = require("../models/ResumeAnalysis");
const analyzeResume = require("../utils/atsAnalyzer");

const uploadDir = path.join(__dirname, "../uploads");

async function uploadAndAnalyzeResume(req, res) {
  let savedFilePath;

  try {
    if (!req.file) {
      return res.status(400).json({
        message: "Please upload a PDF or DOCX resume."
      });
    }

    const file = req.file;
    const extension = path.extname(file.originalname).toLowerCase();

    const fileType = extension === ".pdf" ? "pdf" :
      extension === ".docx" ? "docx" : null;

    if (!fileType) {
      return res.status(400).json({
        message: "Only PDF and DOCX files are supported."
      });
    }

    let extractedText = "";
    let pageCount = 1;

    if (fileType === "pdf") {
      const pdfData = await pdfParse(file.buffer);
      extractedText = pdfData.text;
      pageCount = pdfData.numpages || 1;
    } else {
      const docxData = await mammoth.extractRawText({
        buffer: file.buffer
      });

      extractedText = docxData.value;
    }

    if (!extractedText || extractedText.trim().length < 30) {
      return res.status(422).json({
        message: "Could not extract enough text. Please upload a text-based resume."
      });
    }

    fs.mkdirSync(uploadDir, { recursive: true });

    const uniqueName = `${Date.now()}-${Math.round(Math.random() * 1e9)}${extension}`;

    savedFilePath = path.join(uploadDir, uniqueName);

    fs.writeFileSync(savedFilePath, file.buffer);

    const analysisResult = analyzeResume(extractedText, fileType);

    // Deactivate previous resumes of this user
    await Resume.updateMany(
      { user: req.user._id },
      { isActive: false }
    );

    const resume = await Resume.create({
      user: req.user._id,
      fileName: path.basename(file.originalname),
      filePath: savedFilePath,
      fileSize: file.size,
      fileType,
      pageCount,
      wordCount: extractedText.trim().split(/\s+/).length,
      rawText: extractedText,
      parsingStatus: "completed",
      parsedData: {
        professionalSummary: "",
        skills: {
          technical: [],
          soft: [],
          toolsAndFrameworks: [],
          all: []
        }
      },
      isActive: true
    });

    const analysis = await ResumeAnalysis.findOneAndUpdate(
      { resume: resume._id, user: req.user._id },
      {
        resume: resume._id,
        user: req.user._id,
        ...analysisResult
      },
      {
        new: true,
        upsert: true,
        runValidators: true,
        setDefaultsOnInsert: true
      }
    );

    await req.user.constructor.findByIdAndUpdate(
      req.user._id,
      { activeResume: resume._id }
    );

    return res.status(201).json({
      message: "Resume uploaded and analyzed successfully.",
      resume: {
        id: resume._id,
        fileName: resume.fileName,
        wordCount: resume.wordCount
      },
      analysis
    });

  } catch (error) {
    console.error("Resume analysis error:", error);

    if (savedFilePath && fs.existsSync(savedFilePath)) {
      fs.unlinkSync(savedFilePath);
    }

    return res.status(500).json({
      message: "Resume analysis failed.",
      error: error.message
    });
  }
}

async function getResumeAnalysis(req, res) {
  try {
    const analysis = await ResumeAnalysis.findOne({
      user: req.user._id
    }).sort({ createdAt: -1 });

    if (!analysis) {
      return res.status(404).json({
        message: "No resume analysis found. Please upload your resume first."
      });
    }

    return res.status(200).json({ analysis });

  } catch (error) {
    console.error("Fetch analysis error:", error);

    return res.status(500).json({
      message: "Unable to fetch resume analysis."
    });
  }
}

module.exports = {
  uploadAndAnalyzeResume,
  getResumeAnalysis
};
