const express = require("express");
const router = express.Router();
const { getPricingPlans, getPricingPlansAdmin, createPricingPlan, updatePricingPlan, deletePricingPlan } = require("../controllers/PricingController");
const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// Public
router.get("/public", getPricingPlans);

// Admin
router.get("/", protect, adminOnly, getPricingPlansAdmin);
router.post("/", protect, adminOnly, createPricingPlan);
router.put("/:id", protect, adminOnly, updatePricingPlan);
router.delete("/:id", protect, adminOnly, deletePricingPlan);

module.exports = router;
