const { check, validationResult } = require("express-validator");

exports.validateService = [
  check("title.en", "English title is required").not().isEmpty(),
  check("shortDescription.en", "English short description is required").not().isEmpty(),
  check("longDescription.en", "English long description is required").not().isEmpty(),
  
  check("price", "Price must be a positive number").isFloat({ min: 0 }),
  
  check("currency", "Invalid currency").optional().isIn(["INR", "USD", "EUR", "GBP", "AED"]),
  
  check("duration", "Invalid duration").isIn(["hourly", "daily", "weekly", "monthly", "one-time"]),
  
  check("features", "Features must be an array with at least one item").isArray({ min: 1 }),
  check("features.*.en", "Each feature must have an English translation").not().isEmpty(),

  check("trialDays", "Trial days must be a positive number").optional().isInt({ min: 0 }),
  check("order", "Order must be a number").optional().isInt(),
];

exports.checkServiceValidation = (req, res, next) => {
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
