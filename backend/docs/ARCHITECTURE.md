# LocalBoost Architecture Guide

LocalBoost is a Production-Ready Node.js backend. Over the course of 10 Development Phases, it has transitioned from a standard Express MVC app to a **Service-Oriented Architecture (SOA)** ready for Microservices and AI Integration.

## Component Overview

### Controllers (`/controllers`)
Responsible strictly for handling HTTP requests, mapping payload structures, invoking Services, and returning standard JSON responses. 
*Example: `AiController`, `AnalyticsController`, `CommunicationController`.*

### Services (`/services`)
Holds the heavy lifting and cross-domain business logic.
*Example: `emailService`, `campaignService`, `templateService`. In the future, this is where RabbitMQ or BullMQ jobs are dispatched from.*

### AI Provider Layer (`/services/ai/providers`)
Implements the **Factory Pattern** for Large Language Models. `AIProvider.js` acts as an interface that guarantees consistency across `OpenAIProvider`, `GeminiProvider`, and `ClaudeProvider`.

### Context & Knowledge Engines (`/services/ai`)
Precursors to RAG (Retrieval-Augmented Generation). `ContextBuilder.js` aggregates user/business data, while `KnowledgeService.js` retrieves global platform FAQs and CMS entries.

## Diagram
```mermaid
graph TD
    UI[Frontend / React] --> Auth[Auth Middleware]
    Auth --> API[Express Router]
    
    API --> C_Analytics[AnalyticsController]
    API --> C_Comm[CommunicationController]
    API --> C_AI[AiController]
    
    C_Comm --> S_Email[emailService]
    C_Comm --> S_Camp[campaignService]
    S_Camp --> S_Temp[templateService]
    
    C_AI --> S_Context[ContextBuilder]
    C_AI --> S_Know[KnowledgeService]
    C_AI --> Provider[AIProvider Interface]
    Provider -.-> OpenAI[OpenAI Integration]
    
    S_Context --> DB[(MongoDB)]
    S_Email --> DB
    C_Analytics --> DB
```
