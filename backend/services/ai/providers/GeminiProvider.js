const AIProvider = require("./AIProvider");

class GeminiProvider extends AIProvider {
    constructor(config) {
        super(config);
    }

    async generateResponse(messages, context, prompt) {
        return "Google Gemini Provider Foundation Ready. (Please integrate API key and SDK).";
    }

    async streamResponse(messages, context, prompt, onChunk) {
        onChunk("Gemini stream foundation ready.");
    }

    async embeddings(text) {
        return [];
    }

    async healthCheck() {
        return { status: "offline", provider: "Gemini" };
    }
}

module.exports = GeminiProvider;
