exports.adminOnly = (req, res, next) => {
  try {
    if (!req.user || req.user.role !== "admin") {
      return res.status(403).json({
        success: false,
        message: "Access denied. Admins only.",
        errors: ["Access denied. Admins only."]
      });
    }

    next();
  } catch (err) {
    return res.status(500).json({ success: false, message: "Server error", errors: ["Server error"] });
  }
};