const express = require("express");
const router = express.Router();
const {
  getDashboardMetrics,
  getGrowthAnalytics,
  getBusinessIntelligence,
  getServiceAnalytics,
  getSystemAnalytics,
  exportAnalytics
} = require("../controllers/AnalyticsController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// All analytics endpoints require Admin Authentication
router.use(protect, adminOnly);

router.get("/dashboard", getDashboardMetrics);
router.get("/growth", getGrowthAnalytics);
router.get("/business-intelligence", getBusinessIntelligence);
router.get("/services", getServiceAnalytics);
router.get("/system", getSystemAnalytics);
router.get("/export", exportAnalytics);

module.exports = router;
