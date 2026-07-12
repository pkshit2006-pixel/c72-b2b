const mongoose = require("mongoose");

const activityLogSchema = new mongoose.Schema(
  {
    actionType: {
      type: String,
      required: true,
      enum: [
        "BUSINESS_CREATED", "BUSINESS_APPROVED", "BUSINESS_REJECTED",
        "SERVICE_CREATED", "SERVICE_UPDATED", "SERVICE_DELETED",
        "TESTIMONIAL_CREATED", "TESTIMONIAL_UPDATED", "TESTIMONIAL_DELETED",
        "SETTINGS_UPDATED", "EMAIL_TEMPLATE_CREATED", "USER_LOGGED_IN"
      ]
    },
    entityId: {
      type: mongoose.Schema.Types.ObjectId,
      required: false
    },
    entityName: {
      type: String,
      required: true
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: false // System actions might not have a user
    },
    details: {
      type: mongoose.Schema.Types.Mixed,
      default: {}
    }
  },
  { timestamps: true }
);

// Index for fast querying on the admin dashboard
activityLogSchema.index({ createdAt: -1 });

module.exports = mongoose.model("ActivityLog", activityLogSchema);
