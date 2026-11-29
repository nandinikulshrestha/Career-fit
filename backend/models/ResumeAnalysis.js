const mongoose = require("mongoose");

const sectionAuditSchema = new mongoose.Schema(
  {
    sectionName: {
      type: String,
      required: true,
      enum: ["contactInfo", "summary", "experience", "education", "skills", "projects"],
    },
    isPresent: { type: Boolean, default: false },
    score: { type: Number, min: 0, max: 100, default: 0 },
    status: {
      type: String,
      enum: ["good", "needs_improvement", "critical_issue", "missing"],
      default: "good",
    },
    findings: [{ type: String }],
    recommendations: [{ type: String }],
  },
  { _id: false }
);

const improvementSchema = new mongoose.Schema(
  {
    priority: {
      type: String,
      enum: ["critical", "high", "medium", "low"],
      default: "medium",
    },
    category: {
      type: String,
      enum: ["ats", "impact", "brevity", "formatting", "skills", "grammar"],
      required: true,
    },
    title: { type: String, required: true },
    description: { type: String, required: true },
    exampleBefore: { type: String, default: "" },
    exampleAfter: { type: String, default: "" },
  },
  { _id: false }
);

const resumeAnalysisSchema = new mongoose.Schema(
  {
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
      index: true,
    },
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // 1. Overall Score & Grading
    overallScore: {
      type: Number,
      min: 0,
      max: 100,
      required: true,
    },
    grade: {
      type: String,
      enum: ["A+", "A", "B", "C", "D", "Needs Work"],
      default: function () {
        if (this.overallScore >= 90) return "A+";
        if (this.overallScore >= 80) return "A";
        if (this.overallScore >= 70) return "B";
        if (this.overallScore >= 60) return "C";
        return "Needs Work";
      },
    },

    // 2. Score Breakdown by Dimension
    scoreBreakdown: {
      atsScore: { type: Number, min: 0, max: 100, default: 0 }, // Parseability & ATS compliance
      contentScore: { type: Number, min: 0, max: 100, default: 0 }, // Depth & quality of work
      impactScore: { type: Number, min: 0, max: 100, default: 0 }, // Action verbs, metrics & KPIs
      structureScore: { type: Number, min: 0, max: 100, default: 0 }, // Layout, length, sections
      skillsScore: { type: Number, min: 0, max: 100, default: 0 }, // Skill diversity & relevance
    },

    // 3. ATS Specific Compliance Checks
    atsChecks: {
      isAtsFriendlyFileFormat: { type: Boolean, default: true },
      hasStandardSectionHeadings: { type: Boolean, default: true },
      isContactInfoParseable: { type: Boolean, default: true },
      hasComplexTablesOrGraphics: { type: Boolean, default: false },
      lengthAppropriate: { type: Boolean, default: true },
      detectedSections: [{ type: String }],
      missingEssentialSections: [{ type: String }],
    },

    // 4. Content & Language Metrics
    metrics: {
      totalWordCount: { type: Number, default: 0 },
      bulletPointsCount: { type: Number, default: 0 },
      quantifiedBulletsCount: { type: Number, default: 0 }, // Bullets with numbers, % or $
      quantifiedBulletsPercentage: { type: Number, default: 0 },
      actionVerbsUsed: [{ type: String, trim: true }],
      weakWordsOrBuzzwordsFound: [{ type: String, trim: true }], // e.g. "team player", "handled", "worked on"
      repetitionIssues: [{ type: String }],
    },

    // 5. Section-by-Section Health Audit
    sectionAudits: [sectionAuditSchema],

    // 6. Actionable Improvements & Suggestions
    improvements: [improvementSchema],

    // 7. Key Strengths
    strengths: [{ type: String }],

    // 8. Executive Summary
    summary: {
      type: String,
      default: "",
    },
  },
  {
    timestamps: true,
  }
);

resumeAnalysisSchema.index({ resume: 1, user: 1 }, { unique: true });
resumeAnalysisSchema.index({ overallScore: -1 });

const ResumeAnalysis = mongoose.model("ResumeAnalysis", resumeAnalysisSchema);

module.exports = ResumeAnalysis;
