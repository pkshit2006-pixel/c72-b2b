// models/User.js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: { type: String, unique: true },
  password: String,
  phone: { type: String, unique: true },

  isEmailVerified: { type: Boolean, default: false },

  emailToken: String, // ✅ ADD THIS

  role: { type: String, default: "user" },

  // Phase 1 Additional Fields
  avatar: { type: String, default: "" },
  resetPasswordToken: String,
  resetPasswordExpire: Date,
  refreshToken: String,

}, { timestamps: true });

module.exports = mongoose.model("User", userSchema);

