const { check, validationResult } = require("express-validator");

exports.validateTestimonial = [
  check("customerName", "Customer name is required").not().isEmpty(),
  check("businessName", "Business name is required").not().isEmpty(),
  
  check("rating", "Rating must be between 1 and 5").isInt({ min: 1, max: 5 }),
  
  check("shortQuote.en", "English short quote is required").not().isEmpty(),
  check("shortQuote.en", "English short quote must not exceed 150 characters").isLength({ max: 150 }),
];

exports.checkTestimonialValidation = (req, res, next) => {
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
