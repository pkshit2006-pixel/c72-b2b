const Testimonial = require("../models/Testimonial");
const mongoose = require("mongoose");

// ==============================
// PUBLIC ENDPOINTS
// ==============================

// Public: Get all public success stories
exports.getPublicTestimonials = async (req, res, next) => {
  try {
    const { serviceId, tags, search, page, limit } = req.query;
    
    const filter = {
      published: true,
      allowPublicView: true,
      isDeleted: false
    };

    if (serviceId) filter.serviceId = serviceId;
    if (tags) filter.tags = { $in: tags.split(',') };
    if (search) filter.$text = { $search: search };

    // Support pagination if requested, otherwise return all
    if (page && limit) {
      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 10;
      const skip = (pageNum - 1) * limitNum;

      const total = await Testimonial.countDocuments(filter);
      const testimonials = await Testimonial.find(filter)
        .populate("serviceId", "title")
        .sort(search ? { score: { $meta: "textScore" } } : { featured: -1, createdAt: -1 })
        .skip(skip)
        .limit(limitNum);

      return res.json({
        success: true,
        data: testimonials,
        meta: { total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) }
      });
    }

    // Default backward compatible flat response
    const testimonials = await Testimonial.find(filter)
      .populate("serviceId", "title")
      .sort(search ? { score: { $meta: "textScore" } } : { featured: -1, createdAt: -1 });
      
    res.json(testimonials);
  } catch (err) {
    next(err);
  }
};

// Public: Get homepage testimonials
exports.getHomepageTestimonials = async (req, res, next) => {
  try {
    const testimonials = await Testimonial.find({
      published: true,
      showOnHomepage: true,
      isDeleted: false
    }).sort({ featured: -1, displayOrder: 1, createdAt: -1 });
    
    res.json(testimonials);
  } catch (err) {
    next(err);
  }
};

// Public & Admin: Get single testimonial (by ID or Slug)
exports.getTestimonialById = async (req, res, next) => {
  try {
    const { id } = req.params;
    
    const isObjectId = mongoose.Types.ObjectId.isValid(id);
    const filter = { isDeleted: false };
    
    if (isObjectId) filter._id = id;
    else filter.slug = id;

    const testimonial = await Testimonial.findOne(filter).populate("serviceId");
    
    if (!testimonial) {
      return res.status(404).json({ success: false, message: "Testimonial not found", errors: ["Not found"] });
    }
    
    res.json(testimonial); // Flat response for backward compatibility
  } catch (err) {
    next(err);
  }
};


// ==============================
// ADMIN ENDPOINTS
// ==============================

// Admin: Get all testimonials
exports.getTestimonials = async (req, res, next) => {
  try {
    const { search, published, showOnHomepage, featured, page, limit } = req.query;

    const filter = { isDeleted: false };

    if (search) filter.$text = { $search: search };
    if (published !== undefined) filter.published = published === 'true';
    if (showOnHomepage !== undefined) filter.showOnHomepage = showOnHomepage === 'true';
    if (featured !== undefined) filter.featured = featured === 'true';

    // If pagination requested, return `{ data, meta }` structure
    if (page) {
      const pageNum = parseInt(page) || 1;
      const limitNum = parseInt(limit) || 10;
      const skip = (pageNum - 1) * limitNum;

      const total = await Testimonial.countDocuments(filter);
      const testimonials = await Testimonial.find(filter)
        .populate("serviceId", "title")
        .sort(search ? { score: { $meta: "textScore" } } : { createdAt: -1 })
        .skip(skip)
        .limit(limitNum);

      return res.json({
        success: true,
        data: testimonials,
        meta: { total, page: pageNum, limit: limitNum, pages: Math.ceil(total / limitNum) }
      });
    }

    // Default: Flat array response for legacy frontend
    const testimonials = await Testimonial.find(filter)
      .populate("serviceId", "title")
      .sort(search ? { score: { $meta: "textScore" } } : { createdAt: -1 });

    res.json(testimonials);
  } catch (err) {
    next(err);
  }
};

// Admin: Create a testimonial
exports.createTestimonial = async (req, res, next) => {
  try {
    const newTestimonial = new Testimonial(req.body);
    const saved = await newTestimonial.save();
    res.status(201).json(saved); // Legacy flat response
  } catch (err) {
    if (err.code === 11000) {
      return res.status(400).json({ success: false, message: "A story with this generated slug already exists. Modify business name.", errors: ["Duplicate slug"] });
    }
    next(err);
  }
};

// Admin: Update a testimonial
exports.updateTestimonial = async (req, res, next) => {
  try {
    const updated = await Testimonial.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      req.body,
      { new: true, runValidators: true }
    );
    
    if (!updated) {
      return res.status(404).json({ success: false, message: "Testimonial not found", errors: ["Not found"] });
    }
    
    res.json(updated); // Legacy flat response
  } catch (err) {
    next(err);
  }
};

// Admin: Soft delete a testimonial
exports.deleteTestimonial = async (req, res, next) => {
  try {
    const deleted = await Testimonial.findOneAndUpdate(
      { _id: req.params.id, isDeleted: false },
      { isDeleted: true },
      { new: true }
    );
    
    if (!deleted) {
      return res.status(404).json({ success: false, message: "Testimonial not found", errors: ["Not found"] });
    }
    
    res.json({ success: true, message: "Testimonial deleted successfully" });
  } catch (err) {
    next(err);
  }
};
