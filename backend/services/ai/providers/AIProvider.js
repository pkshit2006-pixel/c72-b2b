/**
 * Base AI Provider Interface
 * All future LLM implementations must extend this class to ensure
 * the controllers never break regardless of which provider is used.
 */
class AIProvider {
    constructor(config) {
        this.config = config;
    }
    
    async generateResponse(messages, context, prompt) {
        throw new Error("Method 'generateResponse()' must be implemented.");
    }

    async streamResponse(messages, context, prompt, onChunk) {
        throw new Error("Method 'streamResponse()' must be implemented.");
    }

    async embeddings(text) {
        throw new Error("Method 'embeddings()' must be implemented.");
    }

    async healthCheck() {
        throw new Error("Method 'healthCheck()' must be implemented.");
    }
}
module.exports = AIProvider;
