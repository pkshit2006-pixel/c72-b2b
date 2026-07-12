const { check, validationResult } = require("express-validator");

exports.validateSignup = [
  check("name", "Name is required").not().isEmpty(),
  check("email", "Please include a valid email").isEmail(),
  check("password", "Please enter a password with 6 or more characters").isLength({ min: 6 }),
  check("phone", "Phone number is required").not().isEmpty(),
];

exports.validateLogin = [
  check("email", "Please include a valid email").isEmail(),
  check("password", "Password is required").exists(),
];

exports.validateResetPassword = [
  check("password", "Please enter a password with 6 or more characters").isLength({ min: 6 }),
];

exports.validateProfileUpdate = [
  check("name", "Name is required").optional().not().isEmpty(),
  check("phone", "Phone number is required").optional().not().isEmpty(),
];

exports.checkValidation = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    // Standardize error format
    return res.status(400).json({
      success: false,
      message: errors.array()[0].msg, // Keep single message for frontend backwards compatibility
      errors: errors.array()
    });
  }
  next();
};
