const mongoose = require("mongoose");

const businessSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: false, // Made optional since Drafts might not have a service yet
      index: true,
    },

    // Core Business Info
    businessName: { type: String, required: true, trim: true },
    ownerName: { type: String, trim: true, default: "" },
    category: { type: String, required: true, trim: true, index: true },
    description: { type: String, required: true },
    businessType: { type: String, trim: true, default: "" },
    gst: { type: String, trim: true, default: "" },
    
    // Contact Info
    phone: { type: String, trim: true, default: "" },
    whatsappNumber: { type: String, required: true, trim: true },
    email: { type: String, trim: true, default: "" },
    website: { type: String, trim: true, default: "" },
    
    // Address Info
    address: { type: String, required: true, trim: true },
    city: { type: String, required: true, trim: true, index: true },
    state: { type: String, trim: true, default: "" },
    country: { type: String, trim: true, default: "" },

    // Assets & External Links
    logo: { type: String, default: "" },
    socialLinks: {
      facebook: { type: String, default: "" },
      instagram: { type: String, default: "" },
      twitter: { type: String, default: "" },
      linkedin: { type: String, default: "" },
    },
    operatingHours: { type: String, default: "" },

    // Verification & Admin lifecycle
    verificationStatus: {
      type: String,
      required: true,
      enum: [
        "draft",
        "submitted",
        "pending", // Kept for backward compatibility
        "pending_review",
        "approved",
        "rejected",
        "suspended",
        "archived"
      ],
      default: "pending_review",
      index: true,
    },
    rejectionReason: { type: String, default: "" },
    verificationNotes: { type: String, default: "" },

    // Soft Delete
    isDeleted: { type: Boolean, default: false, index: true },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Business", businessSchema);