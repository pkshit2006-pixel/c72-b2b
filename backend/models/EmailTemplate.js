const mongoose = require("mongoose");

const emailTemplateSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      unique: true
    },
    subject: {
      type: String,
      required: true,
      trim: true
    },
    bodyHtml: {
      type: String,
      required: true
    },
    category: {
      type: String,
      enum: ["transactional", "marketing", "system", "notification"],
      default: "marketing"
    },
    variables: {
      type: [String],
      default: []
    },
    version: {
      type: Number,
      default: 1
    },
    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft"
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("EmailTemplate", emailTemplateSchema);
