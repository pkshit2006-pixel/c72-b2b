const express = require("express");
const router = express.Router();
const { getAllMedia, uploadMedia, deleteMedia } = require("../controllers/MediaController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

// ADMIN ROUTES (All media management is admin only for now)
router.use(protect, adminOnly);

router.get("/", getAllMedia);
router.post("/upload", uploadMedia);
router.delete("/:id", deleteMedia);

module.exports = router;
