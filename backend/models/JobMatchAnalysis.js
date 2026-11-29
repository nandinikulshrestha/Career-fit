const mongoose = require("mongoose");

const tailoringTipSchema = new mongoose.Schema(
  {
    targetSection: {
      type: String,
      required: true,
      enum: ["summary", "experience", "skills", "projects", "general"],
    },
    recommendation: { type: String, required: true },
    suggestedKeywords: [{ type: String, trim: true }],
  },
  { _id: false }
);

const jobMatchAnalysisSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    resume: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Resume",
      required: true,
      index: true,
    },
    jobDescription: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "JobDescription",
      required: true,
      index: true,
    },

    // Overall Match Score (0 - 100%)
    matchScore: {
      type: Number,
      required: true,
      min: 0,
      max: 100,
    },
    fitLevel: {
      type: String,
      enum: ["High Match", "Moderate Match", "Low Match", "Stretch Role"],
      default: function () {
        if (this.matchScore >= 80) return "High Match";
        if (this.matchScore >= 65) return "Moderate Match";
        if (this.matchScore >= 45) return "Low Match";
        return "Stretch Role";
      },
    },

    // Skills Gap Analysis
    skillsComparison: {
      matchedSkills: [{ type: String, trim: true }],
      missingCriticalSkills: [{ type: String, trim: true }],
      missingNiceToHaveSkills: [{ type: String, trim: true }],
      skillsMatchPercentage: { type: Number, default: 0 },
    },

    // ATS Keyword Match Analysis
    keywordComparison: {
      matchedKeywords: [{ type: String, trim: true }],
      missingKeywords: [{ type: String, trim: true }],
      keywordMatchPercentage: { type: Number, default: 0 },
    },

    // Experience Alignment
    experienceComparison: {
      requiredYears: { type: Number, default: 0 },
      candidateYears: { type: Number, default: 0 },
      isExperienceRequirementMet: { type: Boolean, default: true },
      remarks: { type: String, default: "" },
    },

    // Explanatory breakdown
    matchReason: {
      type: String,
      required: true,
    },

    // Actionable ATS Tailoring Advice
    tailoringAdvice: [tailoringTipSchema],
  },
  {
    timestamps: true,
  }
);

jobMatchAnalysisSchema.index({ user: 1, resume: 1, jobDescription: 1 }, { unique: true });
jobMatchAnalysisSchema.index({ matchScore: -1 });

const JobMatchAnalysis = mongoose.model("JobMatchAnalysis", jobMatchAnalysisSchema);

module.exports = JobMatchAnalysis;
