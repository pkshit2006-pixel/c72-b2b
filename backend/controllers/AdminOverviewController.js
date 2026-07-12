const Business = require("../models/Business");
const Service = require("../models/Service");
const Testimonial = require("../models/Testimonial");
const ActivityLog = require("../models/ActivityLog");
const AdminSettings = require("../models/AdminSettings");

exports.getDashboardMetrics = async (req, res, next) => {
  try {
    // 1. Business Metrics
    const totalBusinesses = await Business.countDocuments({ isDeleted: false });
    const pendingBusinesses = await Business.countDocuments({ isDeleted: false, verificationStatus: "pending_review" });
    const activeBusinesses = await Business.countDocuments({ isDeleted: false, verificationStatus: "approved" });

    // 2. Service Metrics
    const activeServices = await Service.countDocuments({ isActive: true });
    const draftServices = await Service.countDocuments({ isActive: false });

    // 3. Testimonial Metrics
    const totalTestimonials = await Testimonial.countDocuments({ isDeleted: false });
    const publishedTestimonials = await Testimonial.countDocuments({ isDeleted: false, published: true });

    // 4. Pipeline Data (For Funnel UI)
    const pipeline = {
      signedUp: totalBusinesses,
      pending: pendingBusinesses,
      approved: activeBusinesses,
      active: activeBusinesses // Proxy
    };

    res.json({
      success: true,
      data: {
        businesses: {
          total: totalBusinesses,
          pending: pendingBusinesses,
          active: activeBusinesses,
        },
        services: {
          active: activeServices,
          draft: draftServices
        },
        testimonials: {
          total: totalTestimonials,
          published: publishedTestimonials
        },
        pipeline
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getRecentActivity = async (req, res, next) => {
  try {
    const limit = parseInt(req.query.limit) || 10;
    const activities = await ActivityLog.find()
      .populate("userId", "name email")
      .sort({ createdAt: -1 })
      .limit(limit);

    res.json({
      success: true,
      data: activities
    });
  } catch (err) {
    next(err);
  }
};

exports.getGlobalSettings = async (req, res, next) => {
  try {
    let settings = await AdminSettings.findOne();
    if (!settings) {
      settings = await AdminSettings.create({});
    }

    res.json({
      success: true,
      data: settings
    });
  } catch (err) {
    next(err);
  }
};

exports.updateGlobalSettings = async (req, res, next) => {
  try {
    let settings = await AdminSettings.findOne();
    
    if (!settings) {
      settings = await AdminSettings.create(req.body);
    } else {
      settings = await AdminSettings.findOneAndUpdate({}, req.body, { new: true, runValidators: true });
    }

    // Log this action
    await ActivityLog.create({
      actionType: "SETTINGS_UPDATED",
      entityName: "Global Settings",
      userId: req.user.id
    });

    res.json({
      success: true,
      message: "Settings updated successfully",
      data: settings
    });
  } catch (err) {
    next(err);
  }
};
