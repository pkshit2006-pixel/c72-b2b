const mongoose = require("mongoose");

const notificationSchema = new mongoose.Schema({
    recipientId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', index: true, required: true },
    recipientType: { type: String, enum: ['admin', 'business', 'user'], required: true },
    title: { type: String, required: true },
    message: { type: String, required: true },
    type: { type: String, enum: ['system', 'alert', 'message', 'promotion'], default: 'alert' },
    priority: { type: String, enum: ['low', 'normal', 'high', 'urgent'], default: 'normal' },
    readStatus: { type: Boolean, default: false, index: true },
    referenceObject: { type: mongoose.Schema.Types.ObjectId }, // e.g. Business ID, Service ID
    referenceModel: { type: String }, // e.g. "Business", "Service"
    expiresAt: { type: Date } // For TTL indexing if desired
}, { timestamps: true });

module.exports = mongoose.model("Notification", notificationSchema);
