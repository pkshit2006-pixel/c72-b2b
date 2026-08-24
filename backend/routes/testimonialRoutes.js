const express = require("express");
const router = express.Router();

const {
  getTestimonials,
  getTestimonialById,
  createTestimonial,
  updateTestimonial,
  deleteTestimonial,
  getPublicTestimonials,
  getHomepageTestimonials
} = require("../controllers/testimonialController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { validateTestimonial, checkTestimonialValidation } = require("../middleware/testimonialValidation");

// ==============================
// PUBLIC ENDPOINTS
// ==============================
router.get("/public", getPublicTestimonials);
router.get("/homepage", getHomepageTestimonials);

// ==============================
// ADMIN / STANDARD ENDPOINTS
// ==============================
// Note: Frontend getTestimonials() does not currently pass token, keeping unprotected for backward compatibility
router.get("/", getTestimonials);

// Must be below specific paths like /public
router.get("/:id", getTestimonialById);

// Protected Admin Actions
router.post("/", protect, adminOnly, validateTestimonial, checkTestimonialValidation, createTestimonial);
router.put("/:id", protect, adminOnly, validateTestimonial, checkTestimonialValidation, updateTestimonial);
router.delete("/:id", protect, adminOnly, deleteTestimonial);

module.exports = router;
