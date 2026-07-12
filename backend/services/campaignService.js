const Campaign = require("../models/Campaign");
const Business = require("../models/Business");
const User = require("../models/User");
const EmailTemplate = require("../models/EmailTemplate");
const { sendCampaignEmail } = require("./emailService");
const { compileTemplate } = require("./templateService");

/**
 * campaignService.js
 * Handles resolving target audiences and orchestrating the blast.
 */

exports.dispatchCampaign = async (campaignId) => {
  try {
    const campaign = await Campaign.findById(campaignId).populate("templateId");
    if (!campaign) throw new Error("Campaign not found");

    campaign.status = "sending";
    await campaign.save();

    let recipients = [];

    // Resolve Target Audience (Extremely efficient lean query)
    if (campaign.targetAudience === "all") {
      const users = await User.find().select("email _id name").lean();
      recipients = users.map(u => ({ email: u.email, id: u._id, data: { name: u.name } }));
    } else if (campaign.targetAudience === "approved_businesses") {
      const businesses = await Business.find({ verificationStatus: "approved", isDeleted: false })
        .populate("userId", "email name").lean();
      recipients = businesses.map(b => ({
        email: b.userId?.email,
        id: b.userId?._id,
        data: { name: b.userId?.name, business_name: b.businessName }
      })).filter(r => r.email);
    } else if (campaign.targetAudience === "pending_businesses") {
      const businesses = await Business.find({ verificationStatus: "pending_review", isDeleted: false })
        .populate("userId", "email name").lean();
      recipients = businesses.map(b => ({
        email: b.userId?.email,
        id: b.userId?._id,
        data: { name: b.userId?.name, business_name: b.businessName }
      })).filter(r => r.email);
    }

    // Queue Emails
    let sent = 0;
    let failed = 0;

    for (const recipient of recipients) {
      // In a real scenario, this block is pushed to BullMQ or SQS.
      // We run it inline mock-style here.
      try {
        const { html, subject } = await compileTemplate(campaign.templateId.name, recipient.data);
        const result = await sendCampaignEmail(recipient.email, recipient.id, campaign._id, campaign.templateId._id, subject, html);
        
        if (result.success) sent++;
        else failed++;
      } catch (err) {
        failed++;
      }
    }

    campaign.status = "completed";
    campaign.sentCount = sent;
    campaign.failedCount = failed;
    await campaign.save();

    return { success: true, sent, failed };
  } catch (err) {
    console.error("[CampaignService] Dispatch failed:", err);
    await Campaign.findByIdAndUpdate(campaignId, { status: "failed" });
    return { success: false, error: err.message };
  }
};
