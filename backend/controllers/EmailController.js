const EmailTemplate = require("../models/EmailTemplate");
const Campaign = require("../models/Campaign");
const EmailLog = require("../models/EmailLog");
const ActivityLog = require("../models/ActivityLog");
const { dispatchCampaign } = require("../services/campaignService");
const sendEmail = require("../utils/sendEmail");
const User = require("../models/User");
const Business = require("../models/Business");

// Admin: Get all templates
exports.getEmailTemplates = async (req, res, next) => {
  try {
    const templates = await EmailTemplate.find().sort({ createdAt: -1 });
    res.json({ success: true, data: templates });
  } catch (err) {
    next(err);
  }
};

// Admin: Create template
exports.createEmailTemplate = async (req, res, next) => {
  try {
    const template = await EmailTemplate.create(req.body);

    await ActivityLog.create({
      actionType: "EMAIL_TEMPLATE_CREATED",
      entityId: template._id,
      entityName: `Email Template: ${template.name}`,
      userId: req.user.id
    });

    res.status(201).json({ success: true, message: "Template created successfully", data: template });
  } catch (err) {
    if (err.code === 11000) return res.status(400).json({ success: false, message: "Template name already exists" });
    next(err);
  }
};

// Admin: Update template
exports.updateEmailTemplate = async (req, res, next) => {
  try {
    const template = await EmailTemplate.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    if (!template) return res.status(404).json({ success: false, message: "Template not found" });
    res.json({ success: true, message: "Template updated successfully", data: template });
  } catch (err) {
    next(err);
  }
};

// Admin: Delete template
exports.deleteEmailTemplate = async (req, res, next) => {
  try {
    const template = await EmailTemplate.findByIdAndDelete(req.params.id);
    if (!template) return res.status(404).json({ success: false, message: "Template not found" });
    res.json({ success: true, message: "Template deleted successfully" });
  } catch (err) {
    next(err);
  }
};

// ================= CAMPAIGNS =================

// Admin: Create & Dispatch Campaign
exports.sendEmailCampaign = async (req, res, next) => {
  try {
    const { name, templateId, targetAudience } = req.body;
    
    // Create Campaign Document
    const campaign = await Campaign.create({
      name: name || `Campaign ${Date.now()}`,
      templateId,
      targetAudience: targetAudience || 'all',
      status: 'scheduled',
      scheduledAt: new Date()
    });

    // Fire & Forget the Dispatch (Non-blocking queue simulation)
    dispatchCampaign(campaign._id).then(result => {
        if(result.success) {
            ActivityLog.create({
                actionType: "SETTINGS_UPDATED",
                entityName: `Campaign Dispatched: ${campaign.name}`,
                userId: req.user.id,
                details: { sent: result.sent, failed: result.failed }
            }).catch(console.error);
        }
    });

    res.json({
      success: true,
      message: "Email campaign scheduled for dispatch",
      data: campaign
    });
  } catch (err) {
    next(err);
  }
};

// Admin: Get Campaigns
exports.getCampaigns = async (req, res, next) => {
  try {
    const campaigns = await Campaign.find().populate("templateId", "name").sort({ createdAt: -1 });
    res.json({ success: true, data: campaigns });
  } catch (err) {
    next(err);
  }
};

// Admin: Get Email Logs
exports.getEmailLogs = async (req, res, next) => {
  try {
    const logs = await EmailLog.find()
      .populate("templateId", "name subject")
      .populate("campaignId", "name")
      .populate("recipientId", "name email")
      .sort({ createdAt: -1 })
      .limit(100); // Pagination in future
    res.json({ success: true, data: logs });
  } catch (err) {
    next(err);
  }
};

// ================= RAW EMAIL SENDING (Tab 4) =================

exports.sendRawSingleEmail = async (req, res, next) => {
  try {
    const { to, subject, body } = req.body;
    if (!to || !subject || !body) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }
    
    // Parse variables for single email if needed (assuming generic for now)
    const finalBody = body.replace(/{{name}}/g, "User").replace(/{{email}}/g, to).replace(/{{business_name}}/g, "Business");
    
    await sendEmail(to, subject, finalBody);
    
    res.json({ success: true, message: "Direct email sent successfully" });
  } catch (err) {
    console.error("Single email error:", err);
    next(err);
  }
};

exports.sendRawBroadcastEmail = async (req, res, next) => {
  try {
    const { recipientType, subject, body } = req.body;
    if (!recipientType || !subject || !body) {
      return res.status(400).json({ success: false, message: "Missing fields" });
    }

    let recipients = [];
    
    if (recipientType === "all") {
      const users = await User.find({}).select("email name").lean();
      recipients = users.map(u => ({ email: u.email, name: u.name, business_name: "" }));
    } else if (recipientType === "approved") {
      const businesses = await Business.find({ verificationStatus: "approved", isDeleted: false })
        .populate("userId", "email name").lean();
      recipients = businesses.map(b => ({
        email: b.userId?.email,
        name: b.userId?.name,
        business_name: b.businessName
      })).filter(r => r.email);
    } else {
      return res.status(400).json({ success: false, message: "Invalid recipient type" });
    }

    let sent = 0;
    let failed = 0;

    for (const r of recipients) {
      try {
        const finalBody = body
          .replace(/{{name}}/g, r.name || "")
          .replace(/{{email}}/g, r.email || "")
          .replace(/{{business_name}}/g, r.business_name || "");
          
        await sendEmail(r.email, subject, finalBody);
        sent++;
      } catch (err) {
        console.error(`Failed to send to ${r.email}:`, err);
        failed++;
      }
    }

    res.json({ success: true, message: `Broadcast completed. Sent: ${sent}, Failed: ${failed}` });
  } catch (err) {
    console.error("Broadcast error:", err);
    next(err);
  }
};

