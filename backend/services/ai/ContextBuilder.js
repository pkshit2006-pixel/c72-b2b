const Business = require("../../../models/Business");
const User = require("../../../models/User");

/**
 * ContextBuilder.js
 * Prepares user and platform context dynamically to inject into the LLM prompt.
 * This guarantees the AI knows exactly who it is talking to.
 */

exports.buildContext = async (userId) => {
    try {
        const context = {
            systemDate: new Date().toISOString(),
            user: null,
            businesses: []
        };

        if (!userId) return context;

        // Fetch User Data
        const user = await User.findById(userId).select("name email role").lean();
        if (user) {
            context.user = {
                name: user.name,
                role: user.role
            };
        }

        // Fetch Business Data
        const businesses = await Business.find({ userId, isDeleted: false }).lean();
        if (businesses.length > 0) {
            context.businesses = businesses.map(b => ({
                id: b._id,
                name: b.businessName,
                status: b.verificationStatus,
                category: b.category
            }));
        }

        return context;
    } catch (error) {
        console.error("[ContextBuilder] Failed to build context:", error);
        return { systemDate: new Date().toISOString() };
    }
};
