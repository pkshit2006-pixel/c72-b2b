const mongoose = require("mongoose");

const promptTemplateSchema = new mongoose.Schema({
    name: { type: String, required: true, unique: true }, // e.g. "system_onboarding", "business_context"
    type: { type: String, enum: ['system', 'assistant', 'business', 'quick_action'], required: true },
    content: {
        en: { type: String, required: true },
        mr: { type: String, default: "" }
    },
    variables: { type: [String], default: [] }, // e.g. ["{{userName}}"]
    version: { type: String, default: "1.0" },
    isActive: { type: Boolean, default: true }
}, { timestamps: true });

module.exports = mongoose.model("PromptTemplate", promptTemplateSchema);
