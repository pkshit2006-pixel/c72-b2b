const Business = require("../models/Business");
const mongoose = require("mongoose");

// ==============================
// USER ENDPOINTS
// ==============================

exports.createBusiness = async (req, res, next) => {
  try {
    const {
      serviceId,
      businessName,
      ownerName,
      category,
      description,
      businessType,
      gst,
      phone,
      whatsappNumber,
      email,
      website,
      address,
      city,
      state,
      country,
      logo,
      socialLinks,
      operatingHours
    } = req.body;

    // Check for duplicate business name for this user
    const existingBusiness = await Business.findOne({ 
      userId: req.user.id, 
      businessName,
      isDeleted: false 
    });

    if (existingBusiness) {
      return res.status(400).json({ 
        success: false, 
        message: "You already have a business registered with this name",
        errors: ["Duplicate business name"]
      });
    }

    const business = await Business.create({
      userId: req.user.id,
      serviceId,
      businessName,
      ownerName,
      category,
      description,
      businessType,
      gst,
      phone,
      whatsappNumber,
      email,
      website,
      address,
      city,
      state,
      country,
      logo,
      socialLinks,
      operatingHours,
      verificationStatus: "pending_review"
    });

    res.status(201).json({
      success: true,
      message: "Business submitted successfully for review",
      data: business,
    });
  } catch (err) {
    next(err);
  }
};

exports.updateBusiness = async (req, res, next) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, userId: req.user.id, isDeleted: false });

    if (!business) {
      return res.status(404).json({ success: false, message: "Business not found", errors: ["Not found"] });
    }

    // Don't allow updating serviceId or userId here
    const updateData = { ...req.body };
    delete updateData.userId;
    delete updateData.serviceId;
    delete updateData.verificationStatus; // User cannot manually update status

    // If critical info changes, reset to pending_review
    if (updateData.businessName || updateData.gst || updateData.address) {
       updateData.verificationStatus = "pending_review";
    }

    const updatedBusiness = await Business.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    res.json({
      success: true,
      message: "Business updated successfully",
      data: updatedBusiness,
    });
  } catch (err) {
    next(err);
  }
};

exports.getMyBusiness = async (req, res, next) => {
  try {
    const businesses = await Business.find({ userId: req.user.id, isDeleted: false })
      .populate("serviceId", "title price duration");

    res.json({
      success: true,
      message: "Businesses retrieved",
      data: businesses
    });
  } catch (err) {
    next(err);
  }
};

exports.getMyDashboard = async (req, res, next) => {
  try {
    // Get user's primary business (or all)
    const businesses = await Business.find({ userId: req.user.id, isDeleted: false })
      .populate("serviceId", "title price")
      .sort("-createdAt")
      .limit(1);

    const business = businesses.length > 0 ? businesses[0] : null;

    res.json({
      success: true,
      message: "Dashboard data retrieved",
      data: {
        hasBusiness: !!business,
        business: business,
        status: business ? business.verificationStatus : null,
        notifications: [
           // Mocked notifications format
           { id: 1, text: "Welcome to LocalBoost!" }
        ]
      }
    });
  } catch (err) {
    next(err);
  }
};


// ==============================
// ADMIN ENDPOINTS
// ==============================

exports.getAllBusinesses = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const filter = { isDeleted: false };

    if (req.query.status) {
      filter.verificationStatus = req.query.status;
    }
    if (req.query.category) {
      filter.category = req.query.category;
    }
    if (req.query.search) {
      filter.businessName = { $regex: req.query.search, $options: "i" };
    }

    // Sorting
    let sortObj = { createdAt: -1 };
    if (req.query.sort === "oldest") sortObj = { createdAt: 1 };
    else if (req.query.sort === "name") sortObj = { businessName: 1 };

    const total = await Business.countDocuments(filter);
    const businesses = await Business.find(filter)
      .populate("userId", "name email avatar")
      .populate("serviceId", "title")
      .sort(sortObj)
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      message: "Businesses retrieved",
      data: businesses,
      meta: {
        total,
        page,
        limit,
        pages: Math.ceil(total / limit)
      }
    });
  } catch (err) {
    next(err);
  }
};

exports.getBusinessById = async (req, res, next) => {
  try {
    const business = await Business.findOne({ _id: req.params.id, isDeleted: false })
      .populate("userId", "name email avatar")
      .populate("serviceId");

    if (!business) {
      return res.status(404).json({ success: false, message: "Business not found", errors: ["Not found"] });
    }

    res.json({
      success: true,
      message: "Business retrieved",
      data: business
    });
  } catch (err) {
    next(err);
  }
};

exports.updateBusinessStatus = async (req, res, next) => {
  try {
    const { status, rejectionReason, verificationNotes } = req.body;

    const business = await Business.findOne({ _id: req.params.id, isDeleted: false });

    if (!business) {
      return res.status(404).json({ success: false, message: "Business not found", errors: ["Not found"] });
    }

    business.verificationStatus = status;

    if (status === "rejected" || status === "suspended") {
      business.rejectionReason = rejectionReason || "Not specified";
    } else {
      business.rejectionReason = "";
    }

    if (verificationNotes) {
      business.verificationNotes = verificationNotes;
    }

    await business.save();
    
    // Log Activity
    const ActivityLog = require("../models/ActivityLog");
    let actionType = "BUSINESS_APPROVED";
    if (status === "rejected") actionType = "BUSINESS_REJECTED";
    else if (status === "suspended") actionType = "SETTINGS_UPDATED";
    
    await ActivityLog.create({
      actionType,
      entityId: business._id,
      entityName: business.businessName,
      userId: req.user.id
    });

    res.json({
      success: true,
      message: `Business status updated to ${status}`,
      data: business,
    });
  } catch (err) {
    next(err);
  }
};

exports.getDashboardStats = async (req, res, next) => {
  try {
    const stats = await Business.aggregate([
      { $match: { isDeleted: false } },
      { $group: { _id: "$verificationStatus", count: { $sum: 1 } } }
    ]);

    const total = await Business.countDocuments({ isDeleted: false });

    // Format output easily for frontend
    const formattedStats = {
      total,
      byStatus: {}
    };

    stats.forEach(stat => {
      formattedStats.byStatus[stat._id] = stat.count;
    });

    res.json({
      success: true,
      message: "Business stats retrieved",
      data: formattedStats
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ success: false, message: "Business not found", errors: ["Not found"] });
    }

    business.isDeleted = true;
    await business.save();

    res.json({
      success: true,
      message: "Business soft deleted successfully"
    });
  } catch (err) {
    next(err);
  }
};

exports.restoreBusiness = async (req, res, next) => {
  try {
    const business = await Business.findById(req.params.id);

    if (!business) {
      return res.status(404).json({ success: false, message: "Business not found", errors: ["Not found"] });
    }

    business.isDeleted = false;
    await business.save();

    res.json({
      success: true,
      message: "Business restored successfully"
    });
  } catch (err) {
    next(err);
  }
};

exports.bulkApproveBusinesses = async (req, res, next) => {
  try {
    const { businessIds } = req.body;
    if (!Array.isArray(businessIds) || businessIds.length === 0) {
      return res.status(400).json({ success: false, message: "No businesses provided" });
    }

    await Business.updateMany(
      { _id: { $in: businessIds }, isDeleted: false },
      { $set: { verificationStatus: "approved", rejectionReason: "" } }
    );

    res.json({ success: true, message: `${businessIds.length} businesses approved successfully` });
  } catch (err) {
    next(err);
  }
};

exports.bulkDeleteBusinesses = async (req, res, next) => {
  try {
    const { businessIds } = req.body;
    if (!Array.isArray(businessIds) || businessIds.length === 0) {
      return res.status(400).json({ success: false, message: "No businesses provided" });
    }

    await Business.updateMany(
      { _id: { $in: businessIds } },
      { $set: { isDeleted: true } }
    );

    res.json({ success: true, message: `${businessIds.length} businesses soft deleted successfully` });
  } catch (err) {
    next(err);
  }
};