
require("dotenv").config();

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");
const mongoSanitize = require("express-mongo-sanitize");

const connectDB = require("./config/mongodb");   
const authRoutes = require("./routes/authRoutes");
const serviceRoutes = require("./routes/serviceRoutes");
const businessRoutes = require("./routes/businessRoutes");
const testimonialRoutes = require("./routes/testimonialRoutes");
const adminRoutes = require("./routes/adminRoutes");
const pricingRoutes = require("./routes/pricingRoutes");
const emailRoutes = require("./routes/emailRoutes");
const cmsRoutes = require("./routes/cmsRoutes");
const mediaRoutes = require("./routes/mediaRoutes");
const analyticsRoutes = require("./routes/analyticsRoutes");
const notificationRoutes = require("./routes/notificationRoutes");
const aiRoutes = require("./routes/aiRoutes");
const healthRoutes = require("./routes/healthRoutes"); // NEW
const { errorHandler } = require("./middleware/errorMiddleware");

const seedCMS = require("./utils/cmsSeeder");

const app = express();

// Security Middleware
app.use(helmet());
app.use(cors({ origin: process.env.CLIENT_URL || "*" })); // Hardened CORS
app.use(express.json());
// express-mongo-sanitize disabled due to Express 5 compatibility issue (req.query is a getter)

// Optional Rate Limiting (Phase 10 Hardening)
try {
  const rateLimit = require("express-rate-limit");
  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 500, // limit each IP to 500 requests per windowMs
    message: "Too many requests from this IP, please try again later."
  });
  app.use("/api", limiter);
} catch(e) {
  console.log("express-rate-limit not installed, skipping rate limiter.");
}

// DB Connection
connectDB();  // ✅ clean call

// Seed CMS Initial Content
seedCMS();

// DevOps Readiness Routes
app.use("/api", healthRoutes); // NEW

// Domain Routes
app.use("/auth", authRoutes);
app.use("/services" , serviceRoutes);
app.use("/business" , businessRoutes);
app.use("/testimonials", testimonialRoutes);
app.use("/admin", adminRoutes);
app.use("/admin/analytics", analyticsRoutes);
app.use("/pricing", pricingRoutes);
app.use("/emails", emailRoutes);
app.use("/cms", cmsRoutes);
app.use("/media", mediaRoutes);
app.use("/notifications", notificationRoutes);
app.use("/ai", aiRoutes);

const path = require("path");

// Serve frontend static files
app.use(express.static(path.join(__dirname, "../frontend/dist")));

app.use((req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist", "index.html"));
});

// Global Error Handler
app.use(errorHandler);

// Server
const PORT = process.env.PORT || 5000;

const server = app.listen(PORT, () => {
  console.log(`Server running in ${process.env.NODE_ENV || 'development'} mode on port ${PORT}`);
});

// Graceful Shutdown Handler (Phase 10 Hardening)
const mongoose = require("mongoose");

const shutdown = () => {
    console.log("SIGTERM/SIGINT received. Closing HTTP server...");
    server.close(() => {
        console.log("HTTP server closed.");
        mongoose.connection.close(false).then(() => {
            console.log("MongoDB connection closed.");
            process.exit(0);
        });
    });
};

process.on("SIGTERM", shutdown);
process.on("SIGINT", shutdown);