const mongoose = require("mongoose");

const emailLogSchema = new mongoose.Schema({
    recipientEmail: { type: String, required: true, index: true },
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
    templateId: { type: mongoose.Schema.Types.ObjectId, ref: 'EmailTemplate' },
    campaignId: { type: mongoose.Schema.Types.ObjectId, ref: 'Campaign' },
    subject: { type: String },
    status: { type: String, enum: ['sent', 'failed', 'pending', 'bounced'], default: 'pending', index: true },
    providerResponse: { type: mongoose.Schema.Types.Mixed },
    failureReason: { type: String },
    retries: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("EmailLog", emailLogSchema);
