const mongoose = require("mongoose");

const adminSettingsSchema = new mongoose.Schema(
  {
    platformName: {
      type: String,
      default: "LocalBoost"
    },
    supportEmail: {
      type: String,
      default: "support@localboost.io"
    },
    brandLogoUrl: {
      type: String,
      default: ""
    },
    maintenanceMode: {
      type: Boolean,
      default: false
    },
    notifications: {
      emailAlerts: { type: Boolean, default: true },
      smsAlerts: { type: Boolean, default: false },
      browserPush: { type: Boolean, default: true }
    },
    security: {
      requireTwoFactor: { type: Boolean, default: false }
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("AdminSettings", adminSettingsSchema);
