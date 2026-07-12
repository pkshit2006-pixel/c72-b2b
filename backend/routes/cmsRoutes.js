const express = require("express");
const router = express.Router();
const {
  getPageBySlug,
  getGlobalLayout,
  getAllPages,
  createPage,
  updatePage,
  deletePage
} = require("../controllers/CmsController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// PUBLIC ROUTES (No Auth Required)
router.get("/global", getGlobalLayout);
router.get("/pages/:slug", getPageBySlug);

// ADMIN ROUTES (Auth Required)
router.use("/admin", protect, adminOnly);
router.get("/admin/pages", getAllPages);
router.post("/admin/pages", createPage);
router.put("/admin/pages/:slug", updatePage);
router.delete("/admin/pages/:slug", deletePage);

module.exports = router;
