const AIProvider = require("./AIProvider");

class ClaudeProvider extends AIProvider {
    constructor(config) {
        super(config);
    }

    async generateResponse(messages, context, prompt) {
        return "Anthropic Claude Provider Foundation Ready. (Please integrate API key and SDK).";
    }

    async streamResponse(messages, context, prompt, onChunk) {
        onChunk("Claude stream foundation ready.");
    }

    async embeddings(text) {
        return [];
    }

    async healthCheck() {
        return { status: "offline", provider: "Claude" };
    }
}

module.exports = ClaudeProvider;
