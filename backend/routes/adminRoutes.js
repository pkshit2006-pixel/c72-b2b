const express = require("express");
const router = express.Router();
const { getDashboardMetrics, getRecentActivity, getGlobalSettings, updateGlobalSettings } = require("../controllers/AdminOverviewController");
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Protected Admin Routes
router.get("/overview", protect, adminOnly, getDashboardMetrics);
router.get("/activity", protect, adminOnly, getRecentActivity);

router.get("/settings", protect, adminOnly, getGlobalSettings);
router.put("/settings", protect, adminOnly, updateGlobalSettings);

module.exports = router;
