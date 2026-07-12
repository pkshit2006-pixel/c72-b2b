const AiConversation = require("../models/AiConversation");
const { buildContext } = require("../services/ai/ContextBuilder");
const { getGlobalKnowledgeBase } = require("../services/ai/KnowledgeService");
const OpenAIProvider = require("../services/ai/providers/OpenAIProvider"); // The Factory

// 1. Chat Endpoint
exports.processChatMessage = async (req, res, next) => {
    try {
        const { message, conversationId } = req.body;
        const userId = req.user ? req.user.id : null; // Unnati might support guests later

        let conversation;
        
        // Resume or Create Session
        if (conversationId) {
            conversation = await AiConversation.findById(conversationId);
            if (!conversation) return res.status(404).json({ success: false, message: "Conversation not found" });
        } else {
            conversation = await AiConversation.create({ userId, title: "New Conversation" });
        }

        // 1. Log User Message
        conversation.messages.push({ role: "user", content: message });
        await conversation.save();

        // 2. Build Context & Knowledge (RAG Precursor)
        const context = await buildContext(userId);
        const knowledge = await getGlobalKnowledgeBase();

        // 3. Provider Abstraction Call
        // In a real system, you would check config to instantiate OpenAI vs Gemini
        const aiProvider = new OpenAIProvider({});
        
        const aiResponseString = await aiProvider.generateResponse(
            conversation.messages,
            { ...context, knowledge },
            "system_prompt" // Would be fetched from PromptTemplate DB
        );

        // 4. Log AI Response
        conversation.messages.push({ role: "assistant", content: aiResponseString });
        await conversation.save();

        res.json({
            success: true,
            data: {
                conversationId: conversation._id,
                message: aiResponseString
            }
        });
    } catch (err) {
        next(err);
    }
};

// 2. Get User Chat Sessions
exports.getSessions = async (req, res, next) => {
    try {
        const sessions = await AiConversation.find({ userId: req.user.id })
            .select("-messages")
            .sort({ updatedAt: -1 });

        res.json({ success: true, data: sessions });
    } catch (err) {
        next(err);
    }
};

// 3. Get Specific Chat History
exports.getSessionDetails = async (req, res, next) => {
    try {
        const session = await AiConversation.findOne({ _id: req.params.id, userId: req.user.id });
        if (!session) return res.status(404).json({ success: false, message: "Session not found" });

        res.json({ success: true, data: session });
    } catch (err) {
        next(err);
    }
};

// 4. Human Handoff (Escalation)
exports.escalateSession = async (req, res, next) => {
    try {
        const session = await AiConversation.findOneAndUpdate(
            { _id: req.params.id, userId: req.user.id },
            { 
                status: "escalated", 
                escalationDetails: { reason: req.body.reason || "User requested human agent", priority: "high" }
            },
            { new: true }
        );

        if (!session) return res.status(404).json({ success: false, message: "Session not found" });

        res.json({ success: true, message: "Session escalated to human support", data: session });
    } catch (err) {
        next(err);
    }
};
