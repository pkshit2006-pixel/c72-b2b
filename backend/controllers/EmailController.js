const EmailTemplate = require("../models/EmailTemplate");
const Campaign = require("../models/Campaign");
const EmailLog = require("../models/EmailLog");
const ActivityLog = require("../models/ActivityLog");
const { dispatchCampaign } = require("../services/campaignService");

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

