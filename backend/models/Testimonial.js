const mongoose = require("mongoose");
const slugify = require("slugify");

const testimonialSchema = new mongoose.Schema(
  {
    // Author Info
    customerName: {
      type: String,
      required: true,
      trim: true,
    },
    businessName: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      trim: true,
    },
    profileImage: {
      type: String,
      trim: true,
    },

    // Relationships
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
    },

    // Content
    rating: {
      type: Number,
      required: true,
      min: 1,
      max: 5,
    },
    shortQuote: {
      en: { type: String, required: true, maxlength: 150 },
      mr: { type: String, maxlength: 150, default: "" }
    },
    fullStory: {
      en: { type: String, default: "" },
      mr: { type: String, default: "" }
    },
    resultTitle: {
      en: { type: String, default: "" },
      mr: { type: String, default: "" }
    },
    resultDescription: {
      en: { type: String, default: "" },
      mr: { type: String, default: "" }
    },

    // Advanced Content
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    tags: {
      type: [String],
      default: [],
    },
    beforeAfterMetrics: {
      metricName: { type: String, default: "" },
      beforeValue: { type: String, default: "" },
      afterValue: { type: String, default: "" },
    },
    seoMetadata: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      keywords: { type: String, default: "" },
    },

    // Visibility & Flags
    published: {
      type: Boolean,
      default: false,
      index: true,
    },
    showOnHomepage: {
      type: Boolean,
      default: true,
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    allowPublicView: {
      type: Boolean,
      default: true,
    },
    displayOrder: {
      type: Number,
      default: 0,
      index: true,
    },
    
    // Soft Delete
    isDeleted: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  { timestamps: true }
);

// Auto-generate slug before saving if not present
testimonialSchema.pre("save", function (next) {
  if (!this.slug && this.businessName) {
    const baseSlug = `${this.businessName} success story`;
    this.slug = slugify(baseSlug, { lower: true, strict: true }) + "-" + Math.floor(Math.random() * 10000);
  }
  next();
});

// Text index for search
testimonialSchema.index({ "customerName": "text", "businessName": "text", "shortQuote.en": "text" });

module.exports = mongoose.model("Testimonial", testimonialSchema);
