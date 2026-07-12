const express = require("express");
const router = express.Router();
const rateLimit = require("express-rate-limit");

const {
  signup,
  login,
  verifyEmail,
  forgotPassword,
  resetPassword,
  getMe,
  updateProfile,
  logout
} = require("../controllers/authController");

const {
  validateSignup,
  validateLogin,
  validateResetPassword,
  validateProfileUpdate,
  checkValidation
} = require("../middleware/validationMiddleware");

const { protect } = require("../middleware/authMiddleware");

// Rate limiters for auth routes
const loginLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 10, // Limit each IP to 10 login requests per windowMs
  message: { success: false, message: "Too many login attempts, please try again after 15 minutes", errors: ["Too many login attempts"] }
});

const signupLimiter = rateLimit({
  windowMs: 60 * 60 * 1000, // 1 hour
  max: 5, // Limit each IP to 5 signups per hour
  message: { success: false, message: "Too many accounts created from this IP, please try again after an hour", errors: ["Too many accounts created"] }
});

// Public Routes
router.post("/signup", signupLimiter, validateSignup, checkValidation, signup);
router.post("/login", loginLimiter, validateLogin, checkValidation, login);
router.get("/verify-email/:token", verifyEmail);
router.post("/forgot-password", forgotPassword);
router.put("/reset-password/:token", validateResetPassword, checkValidation, resetPassword);

// Protected Routes
router.get("/me", protect, getMe);
router.put("/profile", protect, validateProfileUpdate, checkValidation, updateProfile);
router.post("/logout", protect, logout);

module.exports = router;