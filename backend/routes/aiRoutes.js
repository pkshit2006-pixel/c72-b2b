const express = require("express");
const router = express.Router();
const {
  processChatMessage,
  getSessions,
  getSessionDetails,
  escalateSession
} = require("../controllers/AiController");

const { protect } = require("../middleware/authMiddleware");

// AI endpoints require authentication for context accuracy
router.use(protect);

router.post("/chat", processChatMessage);
router.get("/sessions", getSessions);
router.get("/sessions/:id", getSessionDetails);
router.post("/escalate/:id", escalateSession);

module.exports = router;
