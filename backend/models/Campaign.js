const mongoose = require("mongoose");

const campaignSchema = new mongoose.Schema({
    name: { type: String, required: true },
    templateId: { type: mongoose.Schema.Types.ObjectId, ref: 'EmailTemplate', required: true },
    targetAudience: { 
        type: String, 
        enum: ['all', 'approved_businesses', 'pending_businesses', 'filtered'], 
        default: 'all' 
    },
    filters: {
        category: String,
        city: String,
        services: [{ type: mongoose.Schema.Types.ObjectId, ref: 'Service' }]
    },
    status: { 
        type: String, 
        enum: ['draft', 'scheduled', 'sending', 'completed', 'failed'], 
        default: 'draft' 
    },
    scheduledAt: { type: Date },
    sentCount: { type: Number, default: 0 },
    failedCount: { type: Number, default: 0 }
}, { timestamps: true });

module.exports = mongoose.model("Campaign", campaignSchema);
