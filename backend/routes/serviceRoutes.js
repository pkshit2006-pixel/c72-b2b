const express = require("express");
const router = express.Router();

const {
  getAllServices,
  getServiceByIdOrSlug,
  getAllServicesAdmin,
  createService,
  updateService,
  deleteService,
  bulkUpdateOrdering,
  toggleVisibility
} = require("../controllers/ServiceController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { validateService, checkServiceValidation } = require("../middleware/serviceValidation");

// ==============================
// PUBLIC ROUTES
// ==============================
router.get("/", getAllServices);

// Admin Paginated Route
router.get("/admin/list", protect, adminOnly, getAllServicesAdmin);

// Bulk Update Ordering (Must be defined before /:id to avoid conflict)
router.put("/ordering", protect, adminOnly, bulkUpdateOrdering);

// Get single service by ID or Slug
router.get("/:id", getServiceByIdOrSlug);

// ==============================
// ADMIN ROUTES (Backward Compatible Paths)
// ==============================

// Create Service
router.post("/", protect, adminOnly, validateService, checkServiceValidation, createService);

// Update Service
router.put("/:id", protect, adminOnly, validateService, checkServiceValidation, updateService);

// Delete Service
router.delete("/:id", protect, adminOnly, deleteService);

// Toggle Visibility
router.patch("/:id/visibility", protect, adminOnly, toggleVisibility);

module.exports = router;