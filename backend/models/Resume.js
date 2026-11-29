const mongoose = require("mongoose");

const linkSchema = new mongoose.Schema(
  {
    platform: { type: String, trim: true }, // LinkedIn, GitHub, Portfolio, etc.
    url: { type: String, trim: true },
  },
  { _id: false }
);

const personalInfoSchema = new mongoose.Schema(
  {
    fullName: { type: String, trim: true },
    email: { type: String, trim: true, lowercase: true },
    phone: { type: String, trim: true },
    location: { type: String, trim: true },
    links: [linkSchema],
  },
  { _id: false }
);

const workExperienceSchema = new mongoose.Schema(
  {
    jobTitle: { type: String, trim: true },
    company: { type: String, trim: true },
    location: { type: String, trim: true },
    startDate: { type: String },
    endDate: { type: String },
    isCurrent: { type: Boolean, default: false },
    durationMonths: { type: Number },
    responsibilities: [{ type: String }],
    technologiesUsed: [{ type: String, trim: true }],
  },
  { _id: false }
);

const educationSchema = new mongoose.Schema(
  {
    degree: { type: String, trim: true },
    institution: { type: String, trim: true },
    fieldOfStudy: { type: String, trim: true },
    startYear: { type: String },
    endYear: { type: String },
    gradeOrGPA: { type: String, trim: true },
  },
  { _id: false }
);

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, trim: true },
    description: { type: String },
    technologiesUsed: [{ type: String, trim: true }],
    projectUrl: { type: String, trim: true },
    highlights: [{ type: String }],
  },
  { _id: false }
);

const certificationSchema = new mongoose.Schema(
  {
    name: { type: String, trim: true },
    issuingOrganization: { type: String, trim: true },
    issueDate: { type: String },
    expirationDate: { type: String },
    credentialId: { type: String, trim: true },
    credentialUrl: { type: String, trim: true },
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    fileName: {
      type: String,
      required: [true, "File name is required"],
      trim: true,
    },
    filePath: {
      type: String,
      required: [true, "File path is required"],
    },
    fileSize: {
      type: Number, // In bytes
      required: true,
    },
    fileType: {
      type: String,
      enum: ["pdf", "docx", "doc", "txt"],
      required: true,
    },
    fileHash: {
      type: String, // MD5 or SHA256 hash to prevent duplicate parsing
      trim: true,
    },
    pageCount: {
      type: Number,
      default: 1,
    },
    wordCount: {
      type: Number,
      default: 0,
    },
    rawText: {
      type: String,
      default: "",
    },
    parsingStatus: {
      type: String,
      enum: ["pending", "processing", "completed", "failed"],
      default: "pending",
      index: true,
    },
    parsingError: {
      type: String,
      default: null,
    },
    version: {
      type: Number,
      default: 1,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    // Extracted Structured Data from Resume
    parsedData: {
      personalInfo: personalInfoSchema,
      professionalSummary: { type: String, default: "" },
      skills: {
        technical: [{ type: String, trim: true }],
        soft: [{ type: String, trim: true }],
        toolsAndFrameworks: [{ type: String, trim: true }],
        all: [{ type: String, trim: true }],
      },
      workExperience: [workExperienceSchema],
      education: [educationSchema],
      projects: [projectSchema],
      certifications: [certificationSchema],
      languages: [
        {
          language: { type: String, trim: true },
          proficiency: { type: String, trim: true },
          _id: false,
        },
      ],
    },
  },
  {
    timestamps: true,
  }
);

// Indexes
resumeSchema.index({ user: 1, isActive: 1 });
resumeSchema.index({ "parsedData.skills.all": 1 });

const Resume = mongoose.model("Resume", resumeSchema);

module.exports = Resume;
