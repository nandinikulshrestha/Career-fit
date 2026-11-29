const mongoose = require("mongoose");

const jobDescriptionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null, // Null indicates a system/benchmark job description; otherwise user-pasted
      index: true,
    },
    title: {
      type: String,
      required: [true, "Job title is required"],
      trim: true,
      index: true,
    },
    company: {
      type: String,
      trim: true,
      default: "Confidential",
    },
    location: {
      type: String,
      trim: true,
      default: "Remote / Flexible",
    },
    rawText: {
      type: String,
      required: [true, "Job description text is required"],
    },
    extractedKeywords: [
      {
        keyword: { type: String, trim: true },
        importance: {
          type: String,
          enum: ["critical", "high", "medium", "nice_to_have"],
          default: "medium",
        },
        _id: false,
      },
    ],
    requiredSkills: [{ type: String, trim: true }],
    preferredSkills: [{ type: String, trim: true }],
    minimumYearsExperience: {
      type: Number,
      default: 0,
    },
    educationRequirement: {
      type: String,
      trim: true,
    },
    isCustomPasted: {
      type: Boolean,
      default: false,
    },
    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

jobDescriptionSchema.index({ title: "text", rawText: "text" });

const JobDescription = mongoose.model("JobDescription", jobDescriptionSchema);

module.exports = JobDescription;
