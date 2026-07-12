# MASTER PROMPT — Backend Engineering Analysis & Implementation Roadmap

## 1. Project Overview

**LocalBoost** is a production-oriented **Digital Services B2B Platform** designed to help local businesses discover, purchase, and manage digital services. 

- **Business Purpose**: Provide an end-to-end ecosystem where business owners can easily scale their operations using managed digital services, while platform administrators maintain complete oversight via the Command Centre.
- **Target Users**: 
  - **Local Businesses**: Small to medium enterprise owners seeking digital transformation (e.g., establishing a digital footprint, managing inventory).
  - **Administrators**: Platform operators who manage services, verify businesses, configure settings, and handle email marketing.
- **Platform Workflow**: A business signs up, verifies email, registers their business details (pending admin verification), and then browses/purchases digital services. Administrators manage business approvals, testimonial publishing, services, and platform configurations.
- **Overall Architecture**: MERN Stack (MongoDB, Express, React, Node.js). The frontend (React/Vite) acts as the single source of truth for product specification. The backend (Express/MongoDB) is currently a REST API.
- **Current Development Status**: The frontend design and component architecture are highly developed and modern, serving as the blueprint. The backend has core CRUD operations (Auth, Businesses, Services, Testimonials) but lacks advanced features (Admin Command Centre metrics, Emailing Engine, AI Assistant, Analytics, and Notifications).

---

## 2. Feature Inventory

| Feature Name | Purpose | Frontend Status | Backend Status | Database Status | API Status | Completion % | Dependencies | Priority |
|---|---|---|---|---|---|---|---|---|
| **Authentication** | User Signup, Login, Email Verification | ✅ Complete (UI) | ✅ Complete | 🟢 Complete | 🟢 Complete | 95% | None | Critical |
| **Business Registration** | Allow users to register & track business | ✅ Complete (UI) | 🟡 Partially Complete | 🟢 Complete | 🟡 Missing Analytics/Activity | 80% | Auth | Critical |
| **Service Management** | Catalog of digital services | ✅ Complete | ✅ Complete | 🟢 Complete | 🟢 Complete | 95% | None | High |
| **Testimonials** | Success stories & reviews | ✅ Complete | ✅ Complete | 🟢 Complete | 🟢 Complete | 95% | Services | Medium |
| **Command Centre (Admin)** | Platform administration | 🟡 UI Mocked | ❌ Missing | 🔴 Missing AdminSettings | 🔴 Missing Dashboard APIs | 15% | Auth (Roles) | High |
| **Email Campaigns** | Marketing & notifications | 🟡 UI Built | ❌ Missing | 🔴 Missing Templates/Logs | 🔴 Missing Send API | 5% | SES/SMTP Provider | Medium |
| **Unnati Assistant** | AI Business Assistant | 🟡 UI Built (Context/Hooks) | ❌ Missing | 🔴 Missing Convos/Messages | 🔴 Missing LLM API | 10% | OpenAI/LLM | Medium |
| **Localization** | Multi-language (en, mr) | ✅ Complete (i18n) | 🟡 Partially Complete (Schema) | 🟡 Needs broader adoption | 🟡 Missing dynamic endpoints | 60% | i18n | Low |

---

## 3. Module-by-Module Analysis

### Authentication
- **Current frontend implementation**: Pages for `SignInSignUp.jsx`, `VerifyEmail.jsx`.
- **Backend currently available**: `authController.js` handles login, signup (with bcrypt), and email token verification. JWT token generation is implemented.
- **Backend missing**: Forgot/Reset password flows, Refresh tokens.
- **Database missing**: None for core auth.
- **Required APIs**: `/api/auth/forgot-password`, `/api/auth/reset-password`.
- **Validation**: Joi or express-validator is recommended for robust backend input validation.
- **Permissions**: Public.

### Business Registration
- **Current frontend implementation**: `BusinessSetupForm.jsx`, `BusinessStatusPending.jsx`. UI is currently static and not wired to APIs.
- **Backend currently available**: `businessController.js` handles creation, status updates, and retrieval.
- **Backend missing**: Business analytics, integration with purchased services.
- **Database missing**: `ActivityLogs` for business actions.
- **Required APIs**: Need integration with frontend. Endpoint for `/api/businesses/stats`.
- **Validation**: Schema-level validation present, needs middleware.
- **Permissions**: Authenticated user (Create), Admin (Update Status).

### Services & Service Details
- **Current frontend implementation**: `Services.jsx`, `ServiceDetail.jsx`. Wired to `serviceApi.js`.
- **Backend currently available**: `ServiceController.js` (CRUD).
- **Backend missing**: Purchasing flow, Stripe/Razorpay integration, User-Service subscription mapping.
- **Database missing**: `Subscriptions` / `Orders` collections.
- **Required APIs**: `/api/orders/checkout`, `/api/orders/history`.
- **Permissions**: Public (View), Admin (Manage).

### Testimonials & Success Stories
- **Current frontend implementation**: `SuccessStories.jsx`, `SuccessStoryDetail.jsx`. Wired to API.
- **Backend currently available**: `testimonialController.js` (CRUD).
- **Backend missing**: None for MVP.
- **Database missing**: None.
- **Required APIs**: Complete.
- **Permissions**: Public (View), Admin (Manage).

### Localization
- **Current frontend implementation**: Context-based i18n (`LanguageProvider.jsx`), JSON dictionaries.
- **Backend currently available**: Schemas for Services and Testimonials have nested objects for `en` and `mr`.
- **Backend missing**: Endpoints to dynamically fetch translations if they move to DB, fallback logic on queries.
- **Database missing**: Potential `Translations` collection if dynamic.
- **Required APIs**: None currently (handled by schema projection).

### Command Centre (Admin Dashboard)
- **Current frontend implementation**: `CommandCentreLayout.jsx`, `Businesses.jsx`, `Settings.jsx`, `AdminDashboard.jsx`. Highly advanced UI using mocked JSON data.
- **Backend currently available**: Only basic CRUD for services/businesses.
- **Backend missing**: Aggregate metrics endpoints (Total Revenue, Active Shops, Growth Delta).
- **Database missing**: `AdminSettings`, `AdminUsers`.
- **Required APIs**: `/api/admin/metrics`, `/api/admin/settings`.
- **Permissions**: Admin Only.

### Email Campaigns
- **Current frontend implementation**: `Emailing.jsx`, `CreateTemplate.jsx`.
- **Backend currently available**: Basic `sendEmail.js` util.
- **Backend missing**: Template management, bulk emailing jobs, open/click tracking.
- **Database missing**: `EmailTemplates`, `EmailLogs`.
- **Required APIs**: `/api/emails/templates` (CRUD), `/api/emails/send-bulk`.
- **Permissions**: Admin Only.

### Unnati Assistant
- **Current frontend implementation**: Context Provider (`AssistantProvider.jsx`), Chat Widgets.
- **Backend currently available**: None.
- **Backend missing**: Webhooks, LLM context generation, conversation storage.
- **Database missing**: `AiConversations`, `AiMessages`.
- **Required APIs**: `/api/ai/chat`, `/api/ai/history`.
- **Permissions**: Authenticated User.

---

## 4. API Inventory

### Current APIs

| Method | Endpoint | Purpose | Frontend Page | Auth Required | Backend Status |
|---|---|---|---|---|---|
| POST | `/api/auth/signup` | Register user | `SignInSignUp.jsx` | No | ✅ Complete |
| POST | `/api/auth/login` | Login user | `SignInSignUp.jsx` | No | ✅ Complete |
| GET | `/api/auth/verify-email/:token` | Verify email | `VerifyEmail.jsx` | No | ✅ Complete |
| GET | `/api/services` | List services | `Services.jsx`, `LocalBoostHomepage.jsx` | No | ✅ Complete |
| GET | `/api/services/:id` | Get service | `ServiceDetail.jsx` | No | ✅ Complete |
| POST | `/api/services` | Create service | `ServiceForm.jsx` | Admin | ✅ Complete |
| PUT | `/api/services/:id` | Edit service | `ServiceForm.jsx` | Admin | ✅ Complete |
| DELETE | `/api/services/:id` | Remove service| `ServiceForm.jsx` | Admin | ✅ Complete |
| GET | `/api/testimonials` | Admin list | `Testimonials.jsx` | Admin | ✅ Complete |
| POST | `/api/testimonials` | Create story | `TestimonialForm.jsx` | Admin | ✅ Complete |
| GET | `/api/testimonials/public` | List public stories | `SuccessStories.jsx` | No | ✅ Complete |
| GET | `/api/testimonials/homepage`| Homepage stories | `LocalBoostHomepage.jsx`| No | ✅ Complete |
| POST | `/api/businesses` | Register biz | `BusinessSetupForm.jsx` | Yes | 🟡 Needs Wiring |
| GET | `/api/businesses/my` | User's biz | `UserDashboard.jsx` | Yes | 🟡 Needs Wiring |

### Missing APIs (Requires Implementation)

| Method | Endpoint | Purpose | Required Request | Expected Response |
|---|---|---|---|---|
| GET | `/api/admin/metrics` | Command Centre Dashboard Stats | `Authorization: Bearer <token>` | `{ totalBusinesses, activeShops, totalRevenue, growthDelta }` |
| GET | `/api/admin/settings` | Get platform settings | `Authorization: Bearer <token>` | `{ currency, languages, maintenanceMode }` |
| POST | `/api/emails/templates` | Create email layout | `{ name, subject, bodyHtml }` | `{ templateId, status }` |
| POST | `/api/ai/chat` | Unnati Assistant Query | `{ message, context: { businessId } }` | `{ reply, suggestedActions }` |

---

## 5. Database Documentation

### Current Collections

1. **Users**
   - **Fields**: `name`, `email`, `password`, `phone`, `isEmailVerified`, `emailToken`, `role`.
   - **Relationships**: Parent of Businesses.
2. **Businesses**
   - **Fields**: `userId`, `serviceId`, `businessName`, `category`, `description`, `address`, `city`, `whatsappNumber`, `verificationStatus`, `rejectionReason`.
   - **Relationships**: `userId` (Ref: User), `serviceId` (Ref: Service).
3. **Services**
   - **Fields**: Localized `title`, `shortDescription`, `longDescription`, `features`. Standard `price`, `currency`, `duration`, `category`, `isActive`.
4. **Testimonials**
   - **Fields**: `customerName`, `businessName`, `city`, `profileImage`, `serviceId`, `rating`, `shortQuote` (localized), `fullStory` (localized).

### Missing / Required Collections (Future Expansion)

1. **EmailTemplates**: `name`, `subjectTemplate`, `htmlBody`, `variables`, `createdAt`.
2. **EmailLogs**: `recipient`, `templateId`, `status` (sent/failed), `openedAt`, `timestamp`.
3. **AdminSettings**: `key` (e.g. `SUPPORT_EMAIL`, `DEFAULT_CURRENCY`), `value`, `updatedBy`.
4. **AdminUsers**: (Optional) if distinct from standard `User` role.
5. **AiConversations**: `businessId`, `userId`, `startedAt`, `status`.
6. **AiMessages**: `conversationId`, `role` (user/assistant), `content`, `timestamp`.
7. **Notifications**: `userId`, `type`, `message`, `isRead`, `link`.
8. **ActivityLogs**: `userId`, `action` (e.g. LOGIN, UPDATE_BIZ), `ipAddress`, `timestamp`.

---

## 6. Backend Progress Report

| Feature | Frontend | Backend | Database | API | Status | Completion % |
|---|---|---|---|---|---|---|
| Authentication | ✅ Complete | ✅ Complete | ✅ Complete | ✅ Complete | 🟢 Active | 95% |
| Business Verification | ✅ Complete | 🟡 Partial | ✅ Complete | 🟡 Partial | 🟡 Pending Wiring | 80% |
| Service CRUD | ✅ Complete | ✅ Complete | ✅ Complete | ✅ Complete | 🟢 Active | 95% |
| Testimonial CRUD | ✅ Complete | ✅ Complete | ✅ Complete | ✅ Complete | 🟢 Active | 95% |
| Localization | ✅ Complete | 🟡 Partial | 🟡 Partial | 🟡 Partial | 🟡 Needs Expansion | 60% |
| Command Centre (Admin) | ✅ Complete | ❌ Missing | ❌ Missing | ❌ Missing | 🔴 Incomplete | 10% |
| Email Templates | ✅ Complete | ❌ Missing | ❌ Missing | ❌ Missing | 🔴 Incomplete | 5% |
| Settings | ✅ Complete | ❌ Missing | ❌ Missing | ❌ Missing | 🔴 Incomplete | 5% |
| Unnati AI Assistant | ✅ Complete | ❌ Missing | ❌ Missing | ❌ Missing | 🔴 Incomplete | 10% |

---

## 7. Missing Backend Features

### Critical
1. **Command Centre Metrics API**: The frontend dashboard heavily relies on statistics (Total Businesses, Growth). These must be calculated dynamically via Aggregation pipelines in MongoDB.
2. **Frontend-Backend Wiring**: `BusinessSetupForm.jsx` uses `window.location.href` rather than calling `/api/businesses`. This wiring is critical for the flow.

### High
1. **Settings API**: Admin settings for toggling platform-wide configurations.
2. **Roles & Permissions Middleware**: Ensure `/api/admin/*` endpoints strictly check `req.user.role === 'admin'`.

### Medium
1. **Emailing Engine**: Implementation of SES/SendGrid with HTML template storage and scheduling jobs.
2. **Unnati Assistant Integration**: Connecting the `AssistantProvider` to a Node.js backend proxy that queries OpenAI/Claude.

### Low
1. **Activity Logs**: Tracking administrative and user events for auditing.

---

## 8. Frontend → Backend Dependency Matrix

| Frontend Page | Backend Endpoint Required | Model Dependency | Controller | Validations Required |
|---|---|---|---|---|
| `SignInSignUp.jsx` | `POST /auth/login`, `POST /auth/signup` | `User` | `authController` | Email format, Password strength |
| `BusinessSetupForm.jsx` | `POST /businesses` | `Business` | `businessController` | Required fields, valid `serviceId` |
| `UserDashboard.jsx` | `GET /businesses/my` | `Business` | `businessController` | Must be authenticated |
| `Services.jsx` | `GET /services` | `Service` | `ServiceController` | Pagination/Filtering (Optional) |
| `CommandCentreLayout/Businesses.jsx`| `GET /admin/businesses/metrics`, `GET /admin/businesses` | `Business` | `adminController` | `isAdmin` middleware |
| `Emailing.jsx` | `GET /emails/templates`, `POST /emails/send` | `EmailTemplates` | `emailController` | Template validation |
| `UnnatiWidget.jsx` | `POST /ai/chat` | `AiConversations` | `aiController` | Rate limiting |

---

## 9. Database Migration Requirements

- **Missing Collections**: Create Mongoose schemas for `EmailTemplates`, `EmailLogs`, `AdminSettings`, `AiConversations`, `AiMessages`.
- **Missing Fields**: `User` model lacks avatar/profile images. `Business` model lacks an array of purchased/active services (currently 1:1 with `serviceId`).
- **Backward Compatibility**: Any new required fields should have default values to avoid breaking existing documents.

---

## 10. Localization Architecture

- **Current Implementation**: Context-driven on frontend (`LanguageProvider`).
- **Database Structure**: Embedded objects `{ en: String, mr: String }` in `Service` and `Testimonial` models.
- **Fallback Strategy**: If `mr` (Marathi) string is empty, the frontend or backend must fallback to `en` (English).
- **Admin Translation Workflow**: Admins must provide dual-language inputs in the Command Centre forms (currently assumed by UI).
- **Future Languages**: Convert embedded objects to a Map or subdocument array if scaling beyond `en`/`mr` is required (e.g., `translations: { type: Map, of: String }`).

---

## 11. Admin Command Centre

### `Businesses.jsx`
- **Frontend Implementation**: Split-pane layout with data table and details side-panel. Features mocked `BUSINESSES` data.
- **Backend Requirements**: `/api/admin/businesses` returning paginated lists. Aggregate API for Top Stat Cards.
- **Permissions**: `isAdmin`.

### `Settings.jsx`
- **Frontend Implementation**: Tabbed UI for General, Security, Notifications.
- **Backend Requirements**: `GET /api/admin/settings`, `PUT /api/admin/settings`.
- **Database**: `AdminSettings` collection storing key-value configurations.

### `Emailing.jsx` & `CreateTemplate.jsx`
- **Frontend Implementation**: Template builder and campaign lists.
- **Backend Requirements**: CRUD for `EmailTemplates`. Background job queue (e.g., BullMQ) for processing bulk emails.

---

## 12. Unnati Assistant

- **Frontend Architecture**: Highly modular (`AssistantProvider`, `AssistantPanel`, `UnnatiWidget`). Stores chat context locally.
- **Backend Requirements**: Expose a secure API `/api/ai/chat` that receives user prompts + business context, injects system prompts, and routes to an LLM (e.g., OpenAI API).
- **Conversation Storage**: Store chat history in `AiConversations` and `AiMessages` so context is not lost on page refresh.
- **Human Handoff**: Future capability to escalate an AI chat to an Admin support ticket.

---

## 13. Remaining Backend Tasks

- [ ] **Critical**: Wire frontend `BusinessSetupForm` to backend `/api/businesses`.
- [ ] **Critical**: Build `adminController.js` and `/api/admin/metrics` endpoint.
- [ ] **High**: Implement `EmailTemplates` schema and controller.
- [ ] **High**: Implement Settings CRUD.
- [ ] **Medium**: Create `aiController.js` and connect to OpenAI API.
- [ ] **Medium**: Setup BullMQ or equivalent for background email jobs.
- [ ] **Low**: Centralize input validation using a library like Joi or express-validator.

---

## 14. Suggested Backend Folder Structure

```text
/backend
 ├── /config          # DB, External API configurations
 ├── /controllers     # Route handlers (auth, business, admin, email, ai)
 ├── /middlewares     # Auth (verifyToken, isAdmin), Error handlers, Validators
 ├── /models          # Mongoose Schemas (User, Business, Service, Testimonial, EmailTemplate)
 ├── /routes          # Express route definitions
 ├── /services        # Complex business logic (Payment processing, LLM handling, Bulk Email)
 ├── /utils           # Helpers (sendEmail, formatters, constants)
 ├── /jobs            # Background tasks (BullMQ workers for email)
 └── server.js        # Entry point
```
*Separating logic into `/services` keeps `/controllers` thin and readable.*

---

## 15. Recommended Development Order

- **Phase 1: Critical Integrations**: Wire existing forms (`BusinessSetupForm`, `UserDashboard`) to the existing backend APIs.
- **Phase 2: Admin Metrics**: Build the aggregation endpoints required for the Command Centre `Businesses.jsx` Dashboard.
- **Phase 3: Settings & Configurations**: Build `AdminSettings` and wire `Settings.jsx`.
- **Phase 4: Email Engine**: Create `EmailTemplates` DB models, controllers, and wiring for `CreateTemplate.jsx`.
- **Phase 5: AI Assistant**: Build the `/api/ai/chat` proxy, structure the prompts, and wire `UnnatiWidget.jsx`.
- **Phase 6: Analytics & Logs**: Implement `ActivityLogs` and deeper business insights.

---

## 16. Risks

- **Schema Mismatches**: `Business` model allows 1 `serviceId`. A business might need multiple services (e.g. an array of `subscriptions`). *Requires Verification.*
- **Missing Validations**: Backend controllers currently rely on basic `if (!field)` checks. This can lead to injection or bad data.
- **Security Concerns**: Missing rate-limiting on authentication and AI endpoints. 
- **Technical Debt**: Without an email queue (BullMQ/RabbitMQ), sending bulk emails via `sendEmail.js` directly in the HTTP request cycle will block the Node.js event loop and cause timeouts.

---

## 17. Final Backend Completion Report

### Estimates by Module:
- **Authentication**: 95%
- **Services & Testimonials**: 95%
- **Business Module**: 70% (Missing Analytics and multi-service support)
- **Localization**: 60% (Needs DB integration for dynamic strings)
- **Command Centre UI Integration**: 10%
- **Email Templates**: 5%
- **Unnati AI Assistant**: 5%

**Overall Backend Completion**: ~55%
**Overall Remaining Work**: ~45%

*Reasoning*: While core relational models and CRUD operations are fully functional, the platform's differentiating features (Command Centre dashboard, Email Marketing, AI Assistant) are highly developed on the frontend but non-existent on the backend. Wiring these advanced views to new backend endpoints constitutes the bulk of the remaining work.
