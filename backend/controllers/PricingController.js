const PricingPlan = require("../models/PricingPlan");
const ActivityLog = require("../models/ActivityLog");

// Public: Get all active plans
exports.getPricingPlans = async (req, res, next) => {
  try {
    const plans = await PricingPlan.find({ isActive: true }).sort({ displayOrder: 1 });
    res.json({
      success: true,
      data: plans
    });
  } catch (err) {
    next(err);
  }
};

// Admin: Get all plans
exports.getPricingPlansAdmin = async (req, res, next) => {
  try {
    const plans = await PricingPlan.find().sort({ displayOrder: 1 });
    res.json({
      success: true,
      data: plans
    });
  } catch (err) {
    next(err);
  }
};

// Admin: Create plan
exports.createPricingPlan = async (req, res, next) => {
  try {
    const plan = await PricingPlan.create(req.body);
    
    await ActivityLog.create({
      actionType: "SERVICE_CREATED",
      entityId: plan._id,
      entityName: `Pricing Plan: ${plan.title}`,
      userId: req.user.id
    });

    res.status(201).json({
      success: true,
      message: "Pricing plan created",
      data: plan
    });
  } catch (err) {
    next(err);
  }
};

// Admin: Update plan
exports.updatePricingPlan = async (req, res, next) => {
  try {
    const plan = await PricingPlan.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    
    if (!plan) {
      return res.status(404).json({ success: false, message: "Plan not found" });
    }

    res.json({
      success: true,
      message: "Pricing plan updated",
      data: plan
    });
  } catch (err) {
    next(err);
  }
};

// Admin: Delete plan
exports.deletePricingPlan = async (req, res, next) => {
  try {
    const plan = await PricingPlan.findByIdAndDelete(req.params.id);
    
    if (!plan) {
      return res.status(404).json({ success: false, message: "Plan not found" });
    }

    res.json({
      success: true,
      message: "Pricing plan deleted"
    });
  } catch (err) {
    next(err);
  }
};
