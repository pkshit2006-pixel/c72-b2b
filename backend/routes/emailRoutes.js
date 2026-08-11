const express = require("express");
const router = express.Router();
const {
  getEmailTemplates,
  createEmailTemplate,
  updateEmailTemplate,
  deleteEmailTemplate,
  sendEmailCampaign,
  getCampaigns,
  getEmailLogs,
  sendRawSingleEmail,
  sendRawBroadcastEmail
} = require("../controllers/EmailController");

const { protect } = require("../middleware/authMiddleware");
const { adminOnly } = require("../middleware/adminMiddleware");

router.use(protect, adminOnly);

// Templates
router.route("/templates")
  .get(getEmailTemplates)
  .post(createEmailTemplate);

router.route("/templates/:id")
  .put(updateEmailTemplate)
  .delete(deleteEmailTemplate);

// Campaigns
router.get("/campaigns", getCampaigns);
router.post("/send", sendEmailCampaign);

// Direct Sends (Raw)
router.post("/direct-send", sendRawSingleEmail);
router.post("/direct-broadcast", sendRawBroadcastEmail);

// Logs
router.get("/logs", getEmailLogs);

module.exports = router;
