const EmailLog = require("../models/EmailLog");
const { compileTemplate } = require("./templateService");

/**
 * emailService.js
 * Pluggable architecture to send emails. Currently mocks the dispatch,
 * but ready for SES/SendGrid integration or BullMQ queueing.
 */

exports.sendTransactionalEmail = async (recipientEmail, recipientId, templateName, data) => {
  try {
    // 1. Compile Template
    const { html, subject, templateId } = await compileTemplate(templateName, data);

    // 2. Prepare Log Entry (Pending)
    const log = await EmailLog.create({
      recipientEmail,
      recipientId,
      templateId,
      subject,
      status: "pending"
    });

    // 3. Dispatch (Mocking actual provider here)
    // Here we would use SES or SendGrid: e.g. await sendGrid.send(...)
    const mockProviderSuccess = true; 

    // 4. Update Log status
    if (mockProviderSuccess) {
      log.status = "sent";
      log.providerResponse = { messageId: `mock-${Date.now()}` };
    } else {
      log.status = "failed";
      log.failureReason = "Provider rejected payload";
    }

    await log.save();

    return { success: mockProviderSuccess, messageId: log._id };
  } catch (error) {
    console.error(`[EmailService] Failed to send transactional email: ${error.message}`);
    // Log failure even if compilation failed
    await EmailLog.create({
      recipientEmail,
      recipientId,
      subject: "Template Error",
      status: "failed",
      failureReason: error.message
    });
    return { success: false, error: error.message };
  }
};

// Allows sending bulk campaigns with pre-compiled subject/html
exports.sendCampaignEmail = async (recipientEmail, recipientId, campaignId, templateId, subject, html) => {
  try {
    const log = await EmailLog.create({
      recipientEmail,
      recipientId,
      templateId,
      campaignId,
      subject,
      status: "pending"
    });

    // Mock send
    log.status = "sent";
    await log.save();

    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};
