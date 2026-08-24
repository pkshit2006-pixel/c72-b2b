const express = require("express");
const router = express.Router();

const {
  createBusiness,
  updateBusiness,
  getMyBusiness,
  getMyDashboard,
  getAllBusinesses,
  getBusinessById,
  updateBusinessStatus,
  getDashboardStats,
  deleteBusiness,
  restoreBusiness,
  bulkApproveBusinesses,
  bulkDeleteBusinesses
} = require("../controllers/businessController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");
const { validateBusiness, validateBusinessStatusUpdate, checkBusinessValidation } = require("../middleware/businessValidation");

// ==============================
// USER ROUTES
// ==============================

// Dashboard data
router.get("/dashboard", protect, getMyDashboard);

// Get logged-in user's businesses
router.get("/my", protect, getMyBusiness);

// Submit new business
router.post("/", protect, validateBusiness, checkBusinessValidation, createBusiness);

// Update existing business
router.put("/:id", protect, validateBusiness, checkBusinessValidation, updateBusiness);


// ==============================
// ADMIN ROUTES (Must prefix with /admin to avoid route conflicts with /:id)
// ==============================

// Dashboard stats
router.get("/admin/stats", protect, adminOnly, getDashboardStats);

// Get all businesses (Paginated)
router.get("/admin", protect, adminOnly, getAllBusinesses);

// Get single business
router.get("/admin/:id", protect, adminOnly, getBusinessById);

// Approve / Reject / Suspend
router.put("/admin/:id/status", protect, adminOnly, validateBusinessStatusUpdate, checkBusinessValidation, updateBusinessStatus);

// Soft delete
router.delete("/admin/:id", protect, adminOnly, deleteBusiness);

// Restore business
router.patch("/admin/:id/restore", protect, adminOnly, restoreBusiness);

// Bulk approve
router.put("/admin/bulk/approve", protect, adminOnly, bulkApproveBusinesses);

// Bulk delete
router.put("/admin/bulk/delete", protect, adminOnly, bulkDeleteBusinesses);

module.exports = router;