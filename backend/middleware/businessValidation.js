const { check, validationResult } = require("express-validator");

exports.validateBusiness = [
  check("businessName", "Business name is required").not().isEmpty(),
  check("category", "Category is required").not().isEmpty(),
  check("description", "Description is required").not().isEmpty(),
  check("address", "Address is required").not().isEmpty(),
  check("city", "City is required").not().isEmpty(),
  check("whatsappNumber", "WhatsApp number is required").not().isEmpty(),
  
  // Optional fields with formatting checks
  check("email", "Please include a valid email").optional({ checkFalsy: true }).isEmail(),
  check("website", "Please include a valid URL").optional({ checkFalsy: true }).isURL(),
];

exports.validateBusinessStatusUpdate = [
  check("status", "Valid status is required").isIn([
    "draft",
    "submitted",
    "pending_review",
    "approved",
    "rejected",
    "suspended",
    "archived"
  ])
];

exports.checkBusinessValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg,
      errors: errors.array()
    });
  }
  next();
};
