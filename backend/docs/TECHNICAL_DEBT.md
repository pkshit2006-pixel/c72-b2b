# Technical Debt & Future Refactors

While functionally complete and architecture-ready, below is an honest assessment of improvements required before processing massive public load.

## Immediate (Next Sprint)
1. **Frontend Hookup**: The frontend UI components currently use mocked `DUMMY_USERS` and static metrics. They must be hooked into the new dynamic `/admin/analytics/*` and `/admin/emails/*` routes.
2. **Third-Party Providers**: The `emailService` mocks the transport layer. Must install SendGrid or AWS SES SDKs to physically send the payloads.
3. **AI Provider Implementation**: The AI Provider classes return static strings. Drop in the `openai` NPM package to finalize integration.

## Short-Term (Within 3 Months)
1. **BullMQ / Queue Integration**: The `campaignService` currently executes a heavy `for...of` loop in memory to dispatch mass emails. This should be refactored to push jobs into Redis.
2. **True Pagination**: Add `skip` and `limit` to the `AnalyticsController` email logs and campaign lists.

## Long-Term (1 Year+)
1. **Vector Database**: Migrate the `KnowledgeService` static Mongoose queries into a Pinecone or Qdrant vector store to enable semantic search RAG workflows for the AI.
2. **Microservices Split**: If the `AiController` begins using heavy memory processing PDF uploads, split it out into a standalone Node/Python microservice communicating via gRPC.
