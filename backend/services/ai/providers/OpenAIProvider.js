const AIProvider = require("./AIProvider");

class OpenAIProvider extends AIProvider {
    constructor(config) {
        super(config);
    }

    async generateResponse(messages, context, prompt) {
        return "OpenAI Provider Foundation Ready. (Please integrate API key and SDK).";
    }

    async streamResponse(messages, context, prompt, onChunk) {
        onChunk("OpenAI stream foundation ready.");
    }

    async embeddings(text) {
        return [];
    }

    async healthCheck() {
        return { status: "offline", provider: "OpenAI" };
    }
}

module.exports = OpenAIProvider;
