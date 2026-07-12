const CmsPage = require("../models/CmsPage");

// PUBLIC: Get a specific CMS page by slug
exports.getPageBySlug = async (req, res, next) => {
  try {
    const page = await CmsPage.findOne({ slug: req.params.slug, isPublished: true });
    
    if (!page) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    res.json({
      success: true,
      data: page
    });
  } catch (err) {
    next(err);
  }
};

// PUBLIC: Get global layout data (Navbar, Footer)
exports.getGlobalLayout = async (req, res, next) => {
  try {
    const navbar = await CmsPage.findOne({ slug: "navbar", isPublished: true });
    const footer = await CmsPage.findOne({ slug: "footer", isPublished: true });

    res.json({
      success: true,
      data: {
        navbar: navbar || null,
        footer: footer || null
      }
    });
  } catch (err) {
    next(err);
  }
};

// ADMIN: Get all pages
exports.getAllPages = async (req, res, next) => {
  try {
    const pages = await CmsPage.find().select("slug title isPublished updatedAt");
    res.json({
      success: true,
      data: pages
    });
  } catch (err) {
    next(err);
  }
};

// ADMIN: Create page
exports.createPage = async (req, res, next) => {
  try {
    const page = await CmsPage.create(req.body);
    res.status(201).json({
      success: true,
      data: page
    });
  } catch (err) {
    next(err);
  }
};

// ADMIN: Update page
exports.updatePage = async (req, res, next) => {
  try {
    const page = await CmsPage.findOneAndUpdate(
      { slug: req.params.slug },
      req.body,
      { new: true, runValidators: true }
    );

    if (!page) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    res.json({
      success: true,
      data: page
    });
  } catch (err) {
    next(err);
  }
};

// ADMIN: Delete page
exports.deletePage = async (req, res, next) => {
  try {
    const page = await CmsPage.findOneAndDelete({ slug: req.params.slug });
    
    if (!page) {
      return res.status(404).json({ success: false, message: "Page not found" });
    }

    res.json({
      success: true,
      message: "Page deleted successfully"
    });
  } catch (err) {
    next(err);
  }
};
