const User = require("../models/User");
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const crypto = require("crypto");
const sendEmail = require("../utils/sendEmail");

// 🔹 SIGNUP
exports.signup = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;

    const existingEmail = await User.findOne({ email });
    if (existingEmail) {
      return res.status(400).json({ success: false, message: "Email already exists", errors: ["Email already exists"] });
    }

    const existingPhone = await User.findOne({ phone });
    if (existingPhone) {
      return res.status(400).json({ success: false, message: "Phone already exists", errors: ["Phone already exists"] });
    }

    const hashedPassword = await bcrypt.hash(password, 10);
    const emailToken = crypto.randomBytes(32).toString("hex");

    await User.create({
      name,
      email,
      password: hashedPassword,
      phone,
      emailToken,
      role: "user",
    });

    const verifyLink = `${process.env.FRONTEND_URL || "http://localhost:5173"}/verify-email/${emailToken}`;

    await sendEmail(
      email,
      "Verify Your Email",
      `<h2>Email Verification</h2><p>Click below to verify your email:</p><a href="${verifyLink}">Verify Email</a>`
    );

    return res.status(201).json({
      success: true,
      message: "Signup successful. Please verify your email.",
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 VERIFY EMAIL
exports.verifyEmail = async (req, res, next) => {
  try {
    const { token } = req.params;
    const user = await User.findOne({ emailToken: token });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired link", errors: ["Invalid or expired link"] });
    }

    if (user.isEmailVerified) {
      return res.json({ success: true, message: "Email already verified" });
    }

    user.isEmailVerified = true;
    user.emailToken = undefined;
    await user.save();

    return res.json({ success: true, message: "Email verified successfully" });
  } catch (err) {
    next(err);
  }
};

// 🔹 LOGIN
exports.login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      // Use generic message to prevent user enumeration
      return res.status(400).json({ success: false, message: "Invalid credentials", errors: ["Invalid credentials"] });
    }

    if (!user.isEmailVerified) {
      return res.status(403).json({ success: false, message: "Please verify your email first", errors: ["Please verify your email first"] });
    }

    const isMatch = await bcrypt.compare(password, user.password);
    if (!isMatch) {
      return res.status(400).json({ success: false, message: "Invalid credentials", errors: ["Invalid credentials"] });
    }

    const token = jwt.sign(
      { id: user._id, role: user.role },
      process.env.JWT_SECRET,
      { expiresIn: process.env.JWT_EXPIRES_IN || "1d" }
    );

    return res.json({
      success: true,
      message: "Login successful",
      token,
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        role: user.role,
        avatar: user.avatar
      },
    });
  } catch (err) {
    next(err);
  }
};

// 🔹 GET CURRENT USER PROFILE
exports.getMe = async (req, res, next) => {
  try {
    const user = await User.findById(req.user.id).select("-password -resetPasswordToken -resetPasswordExpire -emailToken");
    res.json({ success: true, message: "Profile fetched", data: user });
  } catch (err) {
    next(err);
  }
};

// 🔹 UPDATE PROFILE
exports.updateProfile = async (req, res, next) => {
  try {
    const { name, phone, avatar } = req.body;
    
    // Check if phone belongs to another user
    if (phone) {
      const existingPhone = await User.findOne({ phone, _id: { $ne: req.user.id } });
      if (existingPhone) {
        return res.status(400).json({ success: false, message: "Phone already exists", errors: ["Phone already exists"] });
      }
    }

    const user = await User.findByIdAndUpdate(
      req.user.id,
      { name, phone, avatar },
      { new: true, runValidators: true }
    ).select("-password -resetPasswordToken -resetPasswordExpire -emailToken");

    res.json({ success: true, message: "Profile updated successfully", data: user });
  } catch (err) {
    next(err);
  }
};

// 🔹 FORGOT PASSWORD
exports.forgotPassword = async (req, res, next) => {
  try {
    const user = await User.findOne({ email: req.body.email });
    if (!user) {
      // Generic message
      return res.json({ success: true, message: "If that email is in our system, a password reset link has been sent." });
    }

    const resetToken = crypto.randomBytes(32).toString("hex");
    
    // Hash token and set to resetPasswordToken field
    user.resetPasswordToken = crypto.createHash("sha256").update(resetToken).digest("hex");
    user.resetPasswordExpire = Date.now() + 15 * 60 * 1000; // 15 mins

    await user.save({ validateBeforeSave: false });

    const resetUrl = `${process.env.FRONTEND_URL || "http://localhost:5173"}/reset-password/${resetToken}`;
    
    try {
      await sendEmail(
        user.email,
        "Password Reset Token",
        `<h2>Password Reset</h2><p>Click below to reset your password:</p><a href="${resetUrl}">Reset Password</a>`
      );
      res.json({ success: true, message: "If that email is in our system, a password reset link has been sent." });
    } catch (err) {
      user.resetPasswordToken = undefined;
      user.resetPasswordExpire = undefined;
      await user.save({ validateBeforeSave: false });
      return res.status(500).json({ success: false, message: "Email could not be sent", errors: ["Email could not be sent"] });
    }
  } catch (err) {
    next(err);
  }
};

// 🔹 RESET PASSWORD
exports.resetPassword = async (req, res, next) => {
  try {
    // Get hashed token
    const resetPasswordToken = crypto.createHash("sha256").update(req.params.token).digest("hex");

    const user = await User.findOne({
      resetPasswordToken,
      resetPasswordExpire: { $gt: Date.now() }
    });

    if (!user) {
      return res.status(400).json({ success: false, message: "Invalid or expired token", errors: ["Invalid or expired token"] });
    }

    user.password = await bcrypt.hash(req.body.password, 10);
    user.resetPasswordToken = undefined;
    user.resetPasswordExpire = undefined;
    await user.save();

    res.json({ success: true, message: "Password reset successful" });
  } catch (err) {
    next(err);
  }
};

// 🔹 LOGOUT
exports.logout = async (req, res, next) => {
  try {
    // If we have refresh tokens in DB, invalidate it here.
    // Since frontend clears localStorage, we just return success.
    res.json({ success: true, message: "Logged out successfully" });
  } catch (err) {
    next(err);
  }
};