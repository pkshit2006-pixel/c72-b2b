const mongoose = require("mongoose");

const messageSchema = new mongoose.Schema({
    role: { type: String, enum: ['user', 'assistant', 'system'], required: true },
    content: { type: String, required: true },
    metadata: { type: mongoose.Schema.Types.Mixed, default: {} },
    timestamp: { type: Date, default: Date.now }
});

const aiConversationSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", index: true },
    businessId: { type: mongoose.Schema.Types.ObjectId, ref: "Business" },
    title: { type: String, default: "New Conversation" },
    messages: [messageSchema],
    status: { type: String, enum: ['active', 'archived', 'escalated', 'closed'], default: 'active', index: true },
    language: { type: String, default: 'en' },
    escalationDetails: {
        escalatedTo: { type: mongoose.Schema.Types.ObjectId, ref: "User" },
        reason: String,
        priority: { type: String, enum: ['low', 'normal', 'high'] }
    }
}, { timestamps: true });

module.exports = mongoose.model("AiConversation", aiConversationSchema);
