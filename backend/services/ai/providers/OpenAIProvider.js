const AIProvider = require("./AIProvider");

class OpenAIProvider extends AIProvider {
    constructor(config) {
        super(config);
    }

    async generateResponse(messages, context, prompt) {
        const lastMessage = messages[messages.length - 1].content.toLowerCase();
        
        // Context variables
        const userName = context.user?.name || "there";
        const businessInfo = context.businesses && context.businesses.length > 0 ? context.businesses[0] : null;
        const platformName = context.knowledge?.platformName || "LocalBoost";
        const services = context.knowledge?.servicesAvailable || [];

        // Simulated AI Logic
        if (lastMessage.includes("human") || lastMessage.includes("agent") || lastMessage.includes("support")) {
            return "I understand you'd like to speak with a human agent. Please click the 'Human Support' Quick Action, or I can escalate this conversation for you.";
        }
        
        if (lastMessage.includes("status") || lastMessage.includes("business")) {
            if (businessInfo) {
                return `Your business **${businessInfo.name}** is currently marked as **${businessInfo.status.toUpperCase()}**. ${businessInfo.status === 'pending' ? 'Our team is reviewing your profile. It usually takes 24-48 hours.' : 'You are fully approved and can access all features!'}`;
            } else {
                return "It looks like you haven't registered a business yet. Would you like help starting the onboarding process?";
            }
        }

        if (lastMessage.includes("service") || lastMessage.includes("offer")) {
            const serviceList = services.map(s => `- **${s.title}**: ${s.description} (Starting at ${s.price})`).join("\\n");
            return `We offer several digital services to help you grow! Here are some of our popular options:\\n\\n${serviceList}\\n\\nWould you like more details on any of these?`;
        }

        if (lastMessage.includes("price") || lastMessage.includes("cost")) {
            return `Our services are competitively priced. For example, our base package starts at **$${services[0]?.price || '99'}**. Pricing depends on the duration and scope of the service. You can view full pricing details on the Services page.`;
        }

        if (lastMessage.includes("hello") || lastMessage.includes("hi") || lastMessage.includes("hey")) {
            return `Hi ${userName}! Welcome back to ${platformName}. How can I assist you today? You can ask me about your business status, our services, or anything else!`;
        }

        return `That's an interesting question! As an AI assistant for ${platformName}, my current knowledge is focused on your business profile, our digital services, and platform support. Could you clarify your question or choose one of the quick actions below?`;
    }

    async streamResponse(messages, context, prompt, onChunk) {
        const response = await this.generateResponse(messages, context, prompt);
        // Simulate streaming
        const chunks = response.split(" ");
        for (let i = 0; i < chunks.length; i++) {
            onChunk(chunks[i] + " ");
            await new Promise(resolve => setTimeout(resolve, 50));
        }
    }

    async embeddings(text) {
        return [];
    }

    async healthCheck() {
        return { status: "offline", provider: "OpenAI" };
    }
}

module.exports = OpenAIProvider;
