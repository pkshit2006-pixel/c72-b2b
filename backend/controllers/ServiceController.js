const Service = require("../models/Service");
const mongoose = require("mongoose");

// ==============================
// PUBLIC ENDPOINTS
// ==============================

// GET ALL SERVICES (PUBLIC)
// Returns a flat array to maintain backward compatibility with Services.jsx
exports.getAllServices = async (req, res, next) => {
  try {
    const { 
      search, 
      category, 
      currency, 
      duration, 
      featured,
      minPrice,
      maxPrice,
      sort
    } = req.query;

    const filter = { visibility: "published" };

    if (search) {
      filter.$text = { $search: search };
    }
    if (category) filter.category = category;
    if (currency) filter.currency = currency;
    if (duration) filter.duration = duration;
    if (featured === "true") filter.featured = true;
    
    if (minPrice || maxPrice) {
      filter.price = {};
      if (minPrice) filter.price.$gte = Number(minPrice);
      if (maxPrice) filter.price.$lte = Number(maxPrice);
    }

    let sortObj = { order: 1, createdAt: -1 };
    
    if (sort === "price_asc") sortObj = { price: 1 };
    if (sort === "price_desc") sortObj = { price: -1 };
    if (sort === "newest") sortObj = { createdAt: -1 };
    
    // If search is used, sort by relevance score by default unless another sort is specified
    if (search && !sort) {
      sortObj = { score: { $meta: "textScore" } };
    }

    const query = Service.find(filter);
    
    if (search && !sort) {
      query.select({ score: { $meta: "textScore" } });
    }

    const services = await query.sort(sortObj);

    // Keep flat array for legacy frontend
    res.json(services);
  } catch (err) {
    next(err);
  }
};

// GET SINGLE SERVICE (BY ID OR SLUG)
exports.getServiceByIdOrSlug = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    // Check if it's a valid Mongo ObjectId, otherwise treat as slug
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const filter = isObjectId ? { _id: id } : { slug: id };
    
    const service = await Service.findOne(filter);

    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found", errors: ["Not found"] });
    }

    // Keep flat object for legacy frontend
    res.json(service);
  } catch (err) {
    next(err);
  }
};


// ==============================
// ADMIN ENDPOINTS
// ==============================

// GET ALL SERVICES (ADMIN) - Paginated structured response
exports.getAllServicesAdmin = async (req, res, next) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;

    const { search, category, visibility } = req.query;
    const filter = {};

    if (search) {
      filter.$text = { $search: search };
    }
    if (category) filter.category = category;
    if (visibility) filter.visibility = visibility;

    const total = await Service.countDocuments(filter);
    const services = await Service.find(filter)
      .sort({ order: 1, createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      message: "Services retrieved",
      data: services,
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

exports.createService = async (req, res, next) => {
  try {
    if (req.body.isActive !== undefined) {
      req.body.visibility = req.body.isActive ? "published" : "draft";
    }
    const service = await Service.create(req.body);

    res.status(201).json({
      success: true,
      message: "Service created successfully",
      data: service,
    });
  } catch (err) {
    // If slug collision
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "A service with this generated slug already exists. Try slightly altering the title.", errors: ["Duplicate slug"] });
    }
    next(err);
  }
};

exports.updateService = async (req, res, next) => {
  try {
    if (req.body.isActive !== undefined) {
      req.body.visibility = req.body.isActive ? "published" : "draft";
    }
    const service = await Service.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found", errors: ["Not found"] });
    }

    res.json({
      success: true,
      message: "Service updated successfully",
      data: service,
    });
  } catch (err) {
    next(err);
  }
};

exports.deleteService = async (req, res, next) => {
  try {
    const service = await Service.findByIdAndDelete(req.params.id);

    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found", errors: ["Not found"] });
    }

    res.json({ success: true, message: "Service deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// BULK UPDATE ORDERING (For drag and drop)
exports.bulkUpdateOrdering = async (req, res, next) => {
  try {
    const { items } = req.body; // Array of { id, order }

    if (!Array.isArray(items)) {
      return res.status(400).json({ success: false, message: "Invalid payload format", errors: ["Payload must contain 'items' array"] });
    }

    // BulkWrite operation
    const bulkOps = items.map((item) => ({
      updateOne: {
        filter: { _id: item.id },
        update: { $set: { order: item.order } }
      }
    }));

    if (bulkOps.length > 0) {
      await Service.bulkWrite(bulkOps);
    }

    res.json({ success: true, message: "Ordering updated successfully" });
  } catch (err) {
    next(err);
  }
};

exports.toggleVisibility = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service) {
      return res.status(404).json({ success: false, message: "Service not found", errors: ["Not found"] });
    }

    // Toggle between published and hidden
    service.visibility = service.visibility === "published" ? "hidden" : "published";
    service.isActive = service.visibility === "published";
    
    await service.save();

    res.json({ 
      success: true, 
      message: `Service visibility set to ${service.visibility}`,
      data: service 
    });
  } catch (err) {
    next(err);
  }
};