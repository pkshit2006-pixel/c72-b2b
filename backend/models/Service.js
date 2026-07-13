const mongoose = require("mongoose");
const slugify = require("slugify");

const serviceSchema = new mongoose.Schema(
  {
    // Content (Localized)
    title: {
      en: { type: String, required: true, trim: true },
      mr: { type: String, trim: true, default: "" }
    },
    shortDescription: {
      en: { type: String, required: true },
      mr: { type: String, default: "" }
    },
    longDescription: {
      en: { type: String, required: true },
      mr: { type: String, default: "" }
    },
    features: {
      type: [{
        en: { type: String, required: true },
        mr: { type: String, default: "" }
      }],
      required: true,
      validate: {
        validator: function(arr) { return arr.length > 0; },
        message: "At least one feature required"
      }
    },

    // Identification & Categorization
    category: {
      type: String,
      default: "general",
      index: true,
    },
    slug: {
      type: String,
      unique: true,
      index: true,
    },
    icon: { 
      type: String, 
      default: "storefront" // Default Material Symbol
    },

    // Pricing & Duration
    price: {
      type: Number,
      required: true,
      index: true,
    },
    currency: {
      type: String,
      enum: ["INR", "USD", "EUR", "GBP", "AED"],
      default: "INR",
    },
    duration: {
      type: String,
      required: true,
      enum: ["hourly", "daily", "weekly", "monthly", "one-time"],
    },
    showPricePublicly: {
      type: Boolean,
      default: true,
    },
    offerFreeTrial: {
      type: Boolean,
      default: false,
    },
    trialDays: {
      type: Number,
      default: 0,
    },

    // Visibility & Ordering
    isActive: { // Keeping for backward compatibility (maps to visibility 'published' if true)
      type: Boolean,
      default: true,
      index: true,
    },
    visibility: {
      type: String,
      enum: ["published", "draft", "hidden"],
      default: "published",
      index: true,
    },
    featured: {
      type: Boolean,
      default: false,
      index: true,
    },
    order: {
      type: Number,
      default: 0, // Lower number = higher priority
      index: true,
    },

    // SEO
    seoMetadata: {
      title: { type: String, default: "" },
      description: { type: String, default: "" },
      keywords: { type: String, default: "" },
    },
  },
  { timestamps: true }
);

// Auto-generate slug before saving if not present
serviceSchema.pre("save", function () {
  if (!this.slug && this.title && this.title.en) {
    this.slug = slugify(this.title.en, { lower: true, strict: true }) + "-" + Math.floor(Math.random() * 1000);
  }
  
  // Keep isActive and visibility perfectly synced
  if (this.isModified("isActive") && !this.isModified("visibility")) {
    this.visibility = this.isActive ? "published" : "hidden";
  } else if (this.isModified("visibility") && !this.isModified("isActive")) {
    this.isActive = this.visibility === "published";
  }
});

// Text index for search
serviceSchema.index({ "title.en": "text", "shortDescription.en": "text", "category": "text" });

module.exports = mongoose.model("Service", serviceSchema);