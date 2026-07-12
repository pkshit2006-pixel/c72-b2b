# LocalBoost Complete Project Setup & Deployment Guide

Welcome to **LocalBoost**, a production-oriented Digital Services B2B Platform.

This document serves as the absolute, definitive guide for cloning, configuring, running, and deploying the LocalBoost platform. It assumes you have never seen this codebase before and walks you through every necessary step.

---

## 1. Project Overview

**Purpose:** LocalBoost connects local businesses with digital services. Vendors can register businesses, while the admin platform provides complete oversight (approvals, service catalogs, analytics, communication).

**Architecture:**
- **Frontend (Source of Truth):** React + Vite. Fully functional, responsive UI.
- **Backend:** Node.js + Express. Built using a Service-Oriented Architecture (SOA).
- **Database:** MongoDB (Mongoose ORM). NoSQL document storage.
- **Stack:** MERN (MongoDB, Express, React, Node.js).

**Folder Structure:**
```text
C72-Digital-Services-B2B-Portal/
├── frontend/          # React + Vite UI
├── backend/           # Node.js + Express API
│   ├── controllers/   # HTTP Request logic
│   ├── services/      # Business logic (SOA)
│   ├── models/        # Mongoose Schemas
│   ├── routes/        # Express Routers
│   └── docs/          # Backend specific docs
├── package.json       # Monorepo startup scripts
└── PROJECT_SETUP_AND_DEPLOYMENT_GUIDE.md
```

---

## 2. Software Requirements

Before touching the codebase, ensure you have the following installed and configured on your machine:
- **Node.js**: v18.x or v20.x
- **npm**: v9.x or higher
- **Git**: For version control
- **Code Editor**: VS Code (recommended)
- **MongoDB Atlas Account**: Free tier is sufficient for development
- **Cloudinary Account**: (Optional, if you wish to swap out base64 image uploads in the future)

---

## 3. Repository Setup

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd C72-Digital-Services-B2B-Portal
   ```

2. **Install Root Dependencies (Monorepo Context):**
   ```bash
   npm install
   ```

3. **Install Frontend Dependencies:**
   ```bash
   cd frontend
   npm install
   cd ..
   ```

4. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

---

## 4. Environment Variables

Environment variables are critical. 

### Backend `.env`
Create a file named `.env` inside the `/backend` directory.

| Variable | Purpose | Required | Default | Example Value |
|---|---|---|---|---|
| `PORT` | The port the Node API runs on | Yes | `5000` | `5000` |
| `NODE_ENV` | Environment context | Yes | `development` | `development` |
| `CLIENT_URL` | Used for CORS. Where the React app lives | Yes | `http://localhost:5173` | `http://localhost:5173` |
| `MONGO_URI` | Connection string for MongoDB | Yes | None | `mongodb+srv://admin:pass@cluster.mongodb.net/localboost` |
| `JWT_SECRET` | Secret key used to sign authentication tokens | Yes | None | `super_secret_jwt_key_123` |
| `JWT_EXPIRE` | How long the auth token lives | Yes | `30d` | `30d` |

*(Note: Third-party services like `SENDGRID_KEY` or `OPENAI_API_KEY` are architectural placeholders for future integrations and are NOT currently required to boot the application).*

### Frontend `.env`
Create a file named `.env` inside the `/frontend` directory.

| Variable | Purpose | Required | Default | Example Value |
|---|---|---|---|---|
| `VITE_API_URL` | Points the frontend to the backend API | Yes | None | `http://localhost:5000` |

---

## 5. MongoDB Atlas Setup

1. Go to [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) and create a free account.
2. Build a Database (Free M0 Cluster).
3. Under **Security > Database Access**, create a new database user. Save the username and password.
4. Under **Security > Network Access**, click "Add IP Address" and select "Allow Access From Anywhere" (`0.0.0.0/0`) for development.
5. Under **Database > Connect**, select "Connect your application" (Node.js).
6. Copy the connection string. Replace `<password>` with the password you created in step 3.
7. Paste this string into your `backend/.env` file as `MONGO_URI`.

---

## 6. Database Initialization

- **Automatic Collections**: Mongoose will automatically create collections the first time a document is inserted. You do not need to manually create tables.
- **CMS Seeder**: The backend natively runs `seedCMS()` on startup (`backend/server.js`). This guarantees that your Homepage sections (Hero, About, Footer) exist in the database immediately upon boot.
- **Indexes**: Mongoose automatically builds indexes on startup based on the Schemas (e.g. text indexes for search, unique constraints on emails).
- **No manual migration scripts are required.**

---

## 7. Email Configuration

**Current State**: The backend utilizes a scalable Service-Oriented Architecture (`backend/services/emailService.js`) but currently **MOCKS** the actual email transport. 
- The system correctly generates an `EmailLog` database record.
- The system correctly compiles the HTML templates using variables (`{{name}}`).
- The system natively skips the network transport and resolves the promise as `true`.

**Future SendGrid Integration**:
To enable real emails, an engineer must:
1. Create a SendGrid account and acquire an API key.
2. Open `backend/services/emailService.js`.
3. Install `@sendgrid/mail`.
4. Swap the `mockProviderSuccess = true;` line with the actual `await sgMail.send(msg)` command.

---

## 8. Authentication Setup

- Authentication uses standard **JWT (JSON Web Tokens)**.
- Tokens are returned on `/auth/login` and must be passed in the `Authorization: Bearer <token>` header by the frontend.
- **Password Hashing**: Passwords are automatically hashed via `bcryptjs` on the `User` schema `pre('save')` hook.
- **Email Verification**: A user receives a token upon signup. Since emails are mocked, you can manually verify a user in the MongoDB interface by setting `isEmailVerified: true`, or by observing the server console logs for the mock verification link.

---

## 9. AI Configuration

**Current State**: The Unnati AI Assistant is structurally fully mapped out but uses **Placeholders** to avoid unexpected LLM API costs.
- The UI triggers `POST /ai/chat`.
- The `AiController` invokes `ContextBuilder` (gathers User/Business data) and `KnowledgeService` (gathers CMS data).
- An `OpenAIProvider` factory class intercepts the prompt and returns a mock string: *"OpenAI Provider Foundation Ready..."*

**To Enable True AI**:
1. Add `OPENAI_API_KEY` to your backend `.env`.
2. Install `npm i openai`.
3. Open `backend/services/ai/providers/OpenAIProvider.js` and inject the SDK logic inside the `generateResponse` method. The routing and context pipelines will remain perfectly intact.

---

## 10. Local Development

You can run the entire stack simultaneously from the root directory using the `concurrently` package.

1. Open a terminal in the root `C72-Digital-Services-B2B-Portal/` directory.
2. Run:
   ```bash
   npm run dev
   ```
3. **Backend Expected URL**: `http://localhost:5000`
4. **Frontend Expected URL**: `http://localhost:5173`

**Health Checks**:
- Visit `http://localhost:5000/api/health` -> Should return `{"status": "UP"}`
- Visit `http://localhost:5000/api/ready` -> Should return `{"status": "READY"}`

---

## 11. Running Complete Project (Step-by-Step)

1. Boot the application via `npm run dev`.
2. Open `http://localhost:5173` in your browser.
3. Click **Sign In/Sign Up** and create a new user account.
4. Go to **Settings > Register Business**. Fill out the business setup form.
5. Log out, or manually change your user role in MongoDB Atlas to `admin`.
6. Log in as an admin and navigate to the **Command Centre** (`/admin`).
7. Go to the Businesses tab and "Approve" the pending business you just created.
8. The platform is now fully synchronized.

---

## 12. Production Deployment

### MongoDB
Ensure your Atlas Network Access allows connections from your deployment server IP, or leave it at `0.0.0.0/0` if deploying to serverless platforms like Render/Vercel.

### Backend (Render / Railway)
1. Connect your GitHub repository to Render/Railway.
2. **Build Command**: `cd backend && npm install`
3. **Start Command**: `node server.js`
4. **Environment Variables**: Add `MONGO_URI`, `JWT_SECRET`, `CLIENT_URL` (pointing to your Vercel frontend), and `NODE_ENV=production`.

### Frontend (Vercel / Netlify)
1. Connect your GitHub repository to Vercel.
2. **Root Directory**: `frontend`
3. **Build Command**: `npm run build`
4. **Environment Variables**: Add `VITE_API_URL` pointing to your deployed backend URL.

---

## 13. Third-Party Services Checklist

| Service | Requires Manual Setup | Status |
|---|---|---|
| **MongoDB Atlas** | Yes | Active & Required |
| **SendGrid/Email** | Yes | MOCKED (Requires future dev) |
| **OpenAI / Gemini** | Yes | MOCKED (Requires future dev) |
| **Cloudinary** | No | Optional. Not currently heavily enforced. |
| **Redis / BullMQ** | Yes | Future Enhancement |

---

## 14. Admin Setup

The platform requires an Admin user to operate the Command Centre.
1. Sign up for a normal account on the frontend.
2. Open MongoDB Atlas.
3. Navigate to the `users` collection.
4. Find your user document, edit it, and change the `role` field from `"user"` to `"admin"`.
5. Refresh the frontend UI. The "Command Centre" link will now appear in your user dropdown.

---

## 15. Common Errors & Troubleshooting

- **MongoDB Connection Timeout**: You forgot to whitelist your IP in Atlas under Network Access (`0.0.0.0/0`).
- **CORS Error in Browser**: Your frontend is trying to access the backend, but the backend's `CLIENT_URL` in `.env` doesn't match exactly. Ensure there is NO trailing slash (e.g. `http://localhost:5173`).
- **Cannot log in (Invalid Credentials)**: Ensure the backend is connected to the exact same MongoDB cluster where you created the user.
- **Frontend 404 on Refresh (Production)**: In Vercel, React Router needs a `vercel.json` rewrite rule to redirect all routes to `index.html`. 
- **Email not sending**: Emails are mocked. They will only show up in the `EmailLog` database collection, not in your actual inbox.

---

## 16. Production Checklist

- [ ] `NODE_ENV` is set to `production`.
- [ ] MongoDB connection string uses a secure, dedicated cluster user.
- [ ] `JWT_SECRET` is a secure, 64+ character random string.
- [ ] `CLIENT_URL` strictly points to the production frontend domain (no `*`).
- [ ] First Admin account has been manually promoted in MongoDB.
- [ ] `/api/health` returns HTTP 200.

---

## 17. Verification Checklist (Post-Setup)

Once deployed, verify the following manually:
- [ ] **Auth**: Can you register, login, and access a protected route?
- [ ] **Business**: Can you submit a business profile? Does it appear as 'pending_review'?
- [ ] **Admin**: Can you access the Command Centre? Can you approve a business?
- [ ] **CMS**: Can you edit the Homepage Hero title in the Command Centre and see it update live on the public site?
- [ ] **AI**: Does the Unnati widget return the fallback placeholder message without crashing?
- [ ] **Analytics**: Does the Dashboard load aggregated charts dynamically?

---

## 18. Future Integrations

### Needs Configuration (Architecture is ready, requires API keys)
1. **SendGrid / SES**: Replace mock logic in `emailService.js`.
2. **OpenAI / Gemini**: Replace mock logic in `OpenAIProvider.js`.

### Future Enhancements
1. **BullMQ + Redis**: Wrap the `campaignService.js` loop inside a queue worker to handle blasting 10,000+ emails async.
2. **Vector Database**: Connect `KnowledgeService.js` to Pinecone/Qdrant to enable genuine semantic search RAG for the AI Assistant.

---
*End of Setup Guide.*
