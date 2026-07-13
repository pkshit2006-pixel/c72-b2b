const mongoose = require("mongoose");
const User = require("../models/User");
const Business = require("../models/Business");
const Service = require("../models/Service");
const Testimonial = require("../models/Testimonial");
const CmsPage = require("../models/CmsPage");
const MediaAsset = require("../models/MediaAsset");
const PricingPlan = require("../models/PricingPlan");
const EmailTemplate = require("../models/EmailTemplate");
const EmailLog = require("../models/EmailLog");
const ActivityLog = require("../models/ActivityLog");
const { parse } = require("json2csv");

// Helper to generate CSV
const exportToCsv = (data, fields) => {
  return parse(data, { fields });
};

// 1. Core Dashboard Metrics (Count Aggregations)
exports.getDashboardMetrics = async (req, res, next) => {
  try {
    const [
      totalUsers,
      verifiedUsers,
      businessStats,
      serviceStats,
      testimonialStats,
      cmsStats,
      mediaCount,
      emailTemplatesCount,
      emailsSentToday
    ] = await Promise.all([
      User.countDocuments(),
      User.countDocuments({ isEmailVerified: true }),
      
      // Business Aggregation
      Business.aggregate([
        { $match: { isDeleted: false } },
        { 
          $group: {
            _id: null,
            total: { $sum: 1 },
            pending: { $sum: { $cond: [{ $eq: ["$verificationStatus", "pending_review"] }, 1, 0] } },
            approved: { $sum: { $cond: [{ $eq: ["$verificationStatus", "approved"] }, 1, 0] } },
            rejected: { $sum: { $cond: [{ $eq: ["$verificationStatus", "rejected"] }, 1, 0] } },
          }
        }
      ]),

      // Service Aggregation
      Service.aggregate([
        { 
          $group: {
            _id: null,
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $eq: ["$visibility", "published"] }, 1, 0] } },
            draft: { $sum: { $cond: [{ $eq: ["$visibility", "draft"] }, 1, 0] } },
          }
        }
      ]),

      // Testimonial Aggregation
      Testimonial.aggregate([
        { $match: { isDeleted: false } },
        { 
          $group: {
            _id: null,
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $eq: ["$published", true] }, 1, 0] } },
            homepage: { $sum: { $cond: [{ $and: [{ $eq: ["$published", true] }, { $eq: ["$showOnHomepage", true] }] }, 1, 0] } },
          }
        }
      ]),

      // CMS Aggregation
      CmsPage.aggregate([
        {
          $group: {
            _id: null,
            total: { $sum: 1 },
            published: { $sum: { $cond: [{ $eq: ["$isPublished", true] }, 1, 0] } }
          }
        }
      ]),

      MediaAsset.countDocuments(),
      EmailTemplate.countDocuments(),
      
      // Emails Sent Today
      EmailLog.countDocuments({
        createdAt: {
          $gte: new Date(new Date().setHours(0, 0, 0, 0)),
          $lt: new Date(new Date().setHours(23, 59, 59, 999))
        },
        status: 'sent'
      })
    ]);

    const bStats = businessStats[0] || { total: 0, pending: 0, approved: 0, rejected: 0 };
    const sStats = serviceStats[0] || { total: 0, published: 0, draft: 0 };
    const tStats = testimonialStats[0] || { total: 0, published: 0, homepage: 0 };
    const cStats = cmsStats[0] || { total: 0, published: 0 };

    res.json({
      success: true,
      data: {
        users: { total: totalUsers, verified: verifiedUsers },
        businesses: bStats,
        services: sStats,
        testimonials: tStats,
        cms: cStats,
        mediaAssets: mediaCount,
        emailTemplates: emailTemplatesCount,
        emailsSentToday: emailsSentToday
      }
    });
  } catch (err) {
    next(err);
  }
};

// 2. Growth Analytics (Time-series Aggregation)
exports.getGrowthAnalytics = async (req, res, next) => {
  try {
    const { range = "monthly" } = req.query; // daily, weekly, monthly, yearly

    let groupId = {};
    if (range === "daily") {
      groupId = { year: { $year: "$createdAt" }, month: { $month: "$createdAt" }, day: { $dayOfMonth: "$createdAt" } };
    } else if (range === "weekly") {
      groupId = { year: { $year: "$createdAt" }, week: { $week: "$createdAt" } };
    } else if (range === "yearly") {
      groupId = { year: { $year: "$createdAt" } };
    } else {
      // Default Monthly
      groupId = { year: { $year: "$createdAt" }, month: { $month: "$createdAt" } };
    }

    const businessGrowth = await Business.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: groupId, count: { $sum: 1 } } },
      { $sort: { "_id.year": 1, "_id.month": 1, "_id.week": 1, "_id.day": 1 } }
    ]);

    const userGrowth = await User.aggregate([
      { $group: { _id: groupId, count: { $sum: 1 } } },
      { $sort: { "_id.year": 1, "_id.month": 1, "_id.week": 1, "_id.day": 1 } }
    ]);

    res.json({
      success: true,
      data: {
        businessGrowth,
        userGrowth
      }
    });
  } catch (err) {
    next(err);
  }
};

// 3. Business Intelligence
exports.getBusinessIntelligence = async (req, res, next) => {
  try {
    const [topCities, categoryDistribution, statusRates] = await Promise.all([
      Business.aggregate([
        { $match: { isDeleted: false } },
        { $group: { _id: "$city", count: { $sum: 1 } } },
        { $sort: { count: -1 } },
        { $limit: 10 }
      ]),
      Business.aggregate([
        { $match: { isDeleted: false } },
        { $group: { _id: "$category", count: { $sum: 1 } } },
        { $sort: { count: -1 } }
      ]),
      Business.aggregate([
        { $match: { isDeleted: false } },
        { $group: { _id: "$verificationStatus", count: { $sum: 1 } } }
      ])
    ]);

    let total = 0;
    let approved = 0;
    let rejected = 0;
    statusRates.forEach(s => {
      total += s.count;
      if (s._id === "approved") approved = s.count;
      if (s._id === "rejected") rejected = s.count;
    });

    res.json({
      success: true,
      data: {
        topCities,
        categoryDistribution,
        approvalRate: total ? (approved / total) * 100 : 0,
        rejectionRate: total ? (rejected / total) * 100 : 0,
      }
    });
  } catch (err) {
    next(err);
  }
};

// 4. Service Analytics
exports.getServiceAnalytics = async (req, res, next) => {
  try {
    const [categoryMetrics, currencyMetrics] = await Promise.all([
      Service.aggregate([
        { $match: { visibility: "published" } },
        { 
          $group: { 
            _id: "$category", 
            count: { $sum: 1 },
            avgPrice: { $avg: "$price" },
            minPrice: { $min: "$price" },
            maxPrice: { $max: "$price" }
          }
        },
        { $sort: { count: -1 } }
      ]),
      Service.aggregate([
        { $match: { visibility: "published" } },
        { $group: { _id: "$currency", count: { $sum: 1 } } }
      ])
    ]);

    res.json({
      success: true,
      data: {
        categoryMetrics,
        currencyMetrics
      }
    });
  } catch (err) {
    next(err);
  }
};

// 5. System Analytics (Storage & Health)
exports.getSystemAnalytics = async (req, res, next) => {
  try {
    // 1. Get database statistics safely using Mongoose
    let dbStats = {};
    if (mongoose.connection && mongoose.connection.db) {
      dbStats = await mongoose.connection.db.command({ dbStats: 1 });
    }

    // 2. Media Storage usage
    const mediaUsage = await MediaAsset.aggregate([
      {
        $group: {
          _id: null,
          totalBytes: { $sum: "$sizeBytes" },
          count: { $sum: 1 }
        }
      }
    ]);

    // 3. Activity Errors (Count)
    const errorActivities = await ActivityLog.countDocuments({ actionType: { $regex: /error/i } });

    res.json({
      success: true,
      data: {
        database: {
          collections: dbStats.collections || 0,
          objects: dbStats.objects || 0,
          dataSize: dbStats.dataSize || 0,
          storageSize: dbStats.storageSize || 0
        },
        media: mediaUsage[0] || { totalBytes: 0, count: 0 },
        errorEvents: errorActivities
      }
    });
  } catch (err) {
    next(err);
  }
};

// 6. Export Analytics Report
exports.exportAnalytics = async (req, res, next) => {
  try {
    const format = req.query.format || "json";
    
    // Grab some high-level aggregated data
    const businesses = await Business.find({ isDeleted: false }).select("businessName ownerName category city verificationStatus createdAt").lean();
    
    if (format === "csv") {
      const fields = ["businessName", "ownerName", "category", "city", "verificationStatus", "createdAt"];
      const csv = exportToCsv(businesses, fields);
      res.header("Content-Type", "text/csv");
      res.attachment("business_report.csv");
      return res.send(csv);
    }

    // Default JSON
    res.json({
      success: true,
      data: businesses
    });
  } catch (err) {
    next(err);
  }
};
