# LOCALBOOST — Project Documentation

**Project Code:** C72 — Digital Services B2B Portal
**Version:** 1.0 MVP
**Last Updated:** June 2026

---

# Table of Contents

1. [Project Overview](#section-1-project-overview)
2. [Project Objectives](#section-2-project-objectives)
3. [Complete Feature List](#section-3-complete-feature-list)
4. [Frontend Architecture](#section-4-frontend-architecture)
5. [Services CMS](#section-5-services-cms)
6. [Testimonial CMS](#section-6-testimonial-cms)
7. [Localization System](#section-7-localization-system)
8. [Multi-Currency System](#section-8-multi-currency-system)
9. [Command Centre](#section-9-command-centre)
10. [Email Management System](#section-10-email-management-system)
11. [Unnati AI Assistant](#section-11-unnati-ai-assistant)
12. [Database Documentation](#section-12-database-documentation)
13. [Frontend–Backend Dependency Matrix](#section-13-frontendbackend-dependency-matrix)
14. [Deployment](#section-14-deployment)
15. [Known Issues & Future Roadmap](#section-15-known-issues--future-roadmap)
16. [Intern Handover Guide](#section-16-intern-handover-guide)
17. [Architecture Diagrams](#section-17-architecture-diagrams)
18. [MVP Scope & Release Checklist](#section-18-mvp-scope--release-checklist)
19. [Local Development Setup Guide](#section-19-local-development-setup-guide)
20. [Deployment Guide (Step-by-Step)](#section-20-deployment-guide-step-by-step)
21. [Complete API Endpoint Reference](#section-21-complete-api-endpoint-reference)
22. [Data Flow Architecture](#section-22-data-flow-architecture)
23. [Troubleshooting Guide](#section-23-troubleshooting-guide)

---

# SECTION 1: PROJECT OVERVIEW

## What is LocalBoost?

LocalBoost is a **Digital Services B2B Platform** designed to help local businesses discover, evaluate, purchase, and manage digital growth services. It serves as a centralized marketplace where small and medium business owners can access professional digital services without the complexity of engaging multiple freelancers or agencies.

## The Problem

Local businesses in tier-2 and tier-3 cities face significant barriers to digital adoption:

- They do not know which digital services they need.
- They cannot evaluate quality or pricing of digital service providers.
- They lack a single point of contact for website development, SEO, marketing, and branding.
- They have no structured onboarding process to begin their digital journey.

## The Solution

LocalBoost provides a curated catalog of digital services, a guided onboarding flow, multilingual support (English and Marathi), and an administrative backend for service providers to manage their offerings. The platform is designed so that a business owner can browse available services, understand pricing in their local currency, register their business, and begin working with LocalBoost within minutes.

## Services Offered Through the Platform

| Service Category | Examples |
|---|---|
| Website Development | Business websites, landing pages, e-commerce sites |
| SEO Services | Google ranking optimization, keyword research, local SEO |
| Social Media Management | Content scheduling, Instagram and Facebook management |
| Branding | Logo design, brand identity, packaging design |
| Google Business Optimization | Google Business Profile setup, review management |
| Digital Marketing Packages | Ad campaigns, email marketing, lead generation |

## Platform Users

| User Role | Description |
|---|---|
| **Public Visitor** | Browses services, reads testimonials, explores the platform |
| **Registered User** | Signs up, submits business information for onboarding |
| **Admin** | Manages services, testimonials, businesses, and platform content |

---

# SECTION 2: PROJECT OBJECTIVES

1. **Help local businesses digitize their presence** by providing a clear, guided path from discovery to service adoption.

2. **Provide centralized service management** so administrators can create, update, price, and control visibility of every service offering from a single dashboard.

3. **Enable business verification workflows** with a structured approval pipeline (pending → approved → rejected) that ensures quality control before onboarding a business.

4. **Support multilingual experiences** with full English and Marathi localization, covering both static UI text and dynamic database content (services, testimonials).

5. **Create a scalable foundation for future AI automation** through the Unnati Assistant framework, which is architected for backend AI integration without requiring frontend changes.

6. **Support dynamic content management** so the homepage, services listing, and testimonials sections are entirely database-driven, with no hardcoded content.

7. **Improve customer onboarding and lead generation** through guided flows, clear calls-to-action, and an assistant that helps users navigate from curiosity to registration.

8. **Enable multi-currency pricing** so services can be offered to international markets with correct currency formatting and symbols (INR, USD, EUR, GBP, AED).

---

# SECTION 3: COMPLETE FEATURE LIST

## Public Website Features

| Feature | Route | Status |
|---|---|---|
| Homepage | `/` | Implemented |
| Services Listing | `/services` | Implemented |
| Service Detail | `/service/:id` | Implemented |
| About Page | `/about` | Implemented |
| How It Works Page | `/how-it-works` | Implemented |
| Business Registration | `/business-setup` | Implemented |
| Business Status Check | `/business-status` | Implemented |
| Success Stories Listing | `/success-stories` | Implemented |
| Success Story Detail | `/success-stories/:id` | Implemented |
| Sign In / Sign Up | `/sign-in` | Implemented |
| Email Verification | `/verify-email/:token` | Implemented |
| Language Switcher | All public pages | Implemented |
| Unnati Growth Assistant | All public pages | Frontend Implemented |

## User Features

| Feature | Description | Status |
|---|---|---|
| View Services | Browse and filter services by category | Implemented |
| Submit Business Information | Multi-step business registration form | Implemented |
| Browse Testimonials | View customer success stories | Implemented |
| Switch Language | Toggle between English and Marathi | Implemented |
| User Dashboard | View submitted business status | Implemented |

## Admin Features

| Feature | Route | Status |
|---|---|---|
| Admin Dashboard | `/admin` | Implemented |
| Service Management | `/admin/service/new`, `/admin/service/edit/:id` | Implemented |
| Business Verification Queue | Command Centre | Implemented |
| Testimonial Management | Command Centre | Implemented |
| Email Template Management | Command Centre | Frontend Implemented |
| Settings | Command Centre | Frontend Implemented |

---

# SECTION 4: FRONTEND ARCHITECTURE

## Technology Stack

| Technology | Version | Purpose |
|---|---|---|
| React | 19.2.4 | UI component library |
| Vite | 8.0.4 | Build tool and dev server |
| React Router DOM | 7.14.0 | Client-side routing |
| Tailwind CSS | 3.4.19 | Utility-first CSS framework |
| React Context API | Built-in | State management (Language, Assistant) |
| Axios | 1.15.0 | HTTP client (available, partially used) |

## Project Structure

```
frontend/src/
├── api/                          # API client modules
│   ├── serviceApi.js             # Service CRUD operations
│   └── testimonialApi.js         # Testimonial CRUD operations
├── components/
│   ├── assistant/                # Unnati Assistant module
│   │   ├── AssistantProvider.jsx # Context provider for assistant state
│   │   ├── AssistantPanel.jsx    # Main chat panel container
│   │   ├── AssistantHeader.jsx   # Panel header with controls
│   │   ├── AssistantMessages.jsx # Chat message renderer
│   │   ├── AssistantQuickActions.jsx # Action button grid
│   │   ├── AssistantInput.jsx    # Text input field
│   │   ├── UnnatiWidget.jsx      # Floating widget trigger
│   │   ├── assistantConfig.js    # Static flow definitions
│   │   └── assistantStyles.css   # Custom animations
│   ├── layout/
│   │   └── CommandCentreLayout.jsx # Sidebar layout for Command Centre
│   └── LanguageToggle.jsx        # EN/MR language switcher component
├── i18n/                         # Localization system
│   ├── LanguageContext.jsx       # React context for language state
│   ├── LanguageProvider.jsx      # Provider with localStorage persistence
│   ├── useTranslation.js        # Hook for accessing translations
│   ├── getLocalizedValue.js     # Utility for dynamic DB content
│   ├── index.js                  # Re-exports for clean imports
│   └── translations/
│       ├── en.json               # English static translations
│       └── mr.json               # Marathi static translations
├── pages/                        # Route-level page components
│   ├── LocalBoostHomepage.jsx    # Public homepage
│   ├── Services.jsx              # Service listing with filtering
│   ├── ServiceDetail.jsx         # Individual service page
│   ├── ServiceForm.jsx           # Admin service create/edit form
│   ├── AdminDashboard.jsx        # Admin dashboard
│   ├── BusinessSetupForm.jsx     # Business registration form
│   ├── BusinessStatusPending.jsx # Registration status page
│   ├── About.jsx                 # About LocalBoost page
│   ├── HowItWorks.jsx            # Process explanation page
│   ├── SignInSignUp.jsx          # Authentication page
│   ├── VerifyEmail.jsx           # Email verification handler
│   ├── UserDashboard.jsx         # User's personal dashboard
│   ├── SuccessStories.jsx        # Testimonials listing page
│   ├── SuccessStoryDetail.jsx    # Individual success story page
│   └── commandcentre/            # Command Centre pages
│       ├── Businesses.jsx        # Business management
│       ├── Testimonials.jsx      # Testimonial listing
│       ├── TestimonialForm.jsx   # Testimonial create/edit form
│       ├── Emailing.jsx          # Email campaign manager
│       ├── CreateTemplate.jsx    # Email template builder
│       └── Settings.jsx          # Platform settings
├── utils/
│   ├── formatCurrency.js         # Intl.NumberFormat currency formatter
│   └── formatters.js             # Duration enum display formatter
├── App.jsx                       # Root component with routing
├── main.jsx                      # Application entry point
└── index.css                     # Global styles and Tailwind directives
```

## Route Architecture

### Public Routes

| Route | Component | Purpose |
|---|---|---|
| `/` | `LocalBoostHomepage` | Main landing page with services, testimonials, CTA sections |
| `/services` | `Services` | Filterable grid of all active services |
| `/service/:id` | `ServiceDetail` | Full detail page for a specific service |
| `/about` | `About` | Company information and mission |
| `/how-it-works` | `HowItWorks` | Step-by-step onboarding explanation |
| `/success-stories` | `SuccessStories` | Published testimonial cards |
| `/success-stories/:id` | `SuccessStoryDetail` | Full testimonial with results |
| `/sign-in` | `SignInSignUp` | Login and registration forms |
| `/verify-email/:token` | `VerifyEmail` | Email verification callback |
| `/business-setup` | `BusinessSetupForm` | Multi-step business onboarding |
| `/business-status` | `BusinessStatusPending` | Business verification status tracker |

### Admin Routes

| Route | Component | Purpose |
|---|---|---|
| `/admin` | `AdminDashboard` | Overview dashboard with quick stats |
| `/admin/:tab` | `AdminDashboard` | Tab-based admin navigation |
| `/admin/service/new` | `ServiceForm` | Create a new service |
| `/admin/service/edit/:id` | `ServiceForm` | Edit an existing service |

### Command Centre Routes

All Command Centre routes are nested under `/admin/commandcentre` and share a persistent sidebar layout via `CommandCentreLayout`.

| Route | Component | Purpose |
|---|---|---|
| `/admin/commandcentre` | `Businesses` (index) | Default view: business management |
| `/admin/commandcentre/businesses` | `Businesses` | Business verification queue |
| `/admin/commandcentre/testimonials` | `Testimonials` | Testimonial listing and management |
| `/admin/commandcentre/testimonials/create` | `TestimonialForm` | Create new testimonial |
| `/admin/commandcentre/testimonials/edit/:id` | `TestimonialForm` | Edit existing testimonial |
| `/admin/commandcentre/emailing` | `Emailing` | Email campaigns and templates |
| `/admin/commandcentre/emailing/create-template` | `CreateTemplate` | Build new email template |
| `/admin/commandcentre/settings` | `Settings` | Platform configuration |

## Context Providers

The application uses two nested context providers configured in `main.jsx` and `App.jsx`:

```
<React.StrictMode>
  <LanguageProvider>          ← Wraps entire app (main.jsx)
    <BrowserRouter>
      <AssistantProvider>     ← Inside router (App.jsx)
        <Routes>...</Routes>
        <UnnatiWidget />
      </AssistantProvider>
    </BrowserRouter>
  </LanguageProvider>
</React.StrictMode>
```

- **LanguageProvider**: Manages the current language (`en` or `mr`), persists selection to `localStorage`, and exposes translations to all components via `useTranslation()`.
- **AssistantProvider**: Manages the Unnati Assistant state (open/closed, messages array, typing indicator, quick actions). Must be inside `<BrowserRouter>` because it uses `useNavigate()`.

---

# SECTION 5: SERVICES CMS

## Overview

The Services CMS is a fully functional content management system that allows administrators to create, edit, activate, deactivate, and delete digital services. All service data is stored in MongoDB and rendered dynamically across the public website.

## Admin Capabilities

| Action | Description |
|---|---|
| Create Service | Multi-step form with localized fields, pricing, features, and metadata |
| Edit Service | Pre-populated form loaded from database via service ID |
| Delete Service | Permanent removal from database |
| Activate/Deactivate | Toggle `isActive` boolean to control public visibility |

## Service Data Structure

| Field | Type | Required | Description |
|---|---|---|---|
| `title` | `{ en: String, mr: String }` | Yes (en) | Service name in English and Marathi |
| `shortDescription` | `{ en: String, mr: String }` | Yes (en) | Brief summary shown on cards |
| `longDescription` | `{ en: String, mr: String }` | Yes (en) | Detailed description on detail page |
| `features` | `[{ en: String, mr: String }]` | Yes | Array of feature items |
| `price` | `Number` | Yes | Numerical price value |
| `currency` | `String` (enum) | No | `INR` (default), `USD`, `EUR`, `GBP`, `AED` |
| `duration` | `String` (enum) | Yes | `hourly`, `daily`, `weekly`, `monthly`, `one-time` |
| `category` | `String` | No | Service category (default: `general`) |
| `isActive` | `Boolean` | No | Controls public visibility (default: `true`) |

## Service Form (`ServiceForm.jsx`)

The service creation form is a comprehensive multi-section form located at `/admin/service/new` (create mode) or `/admin/service/edit/:id` (edit mode). It determines its mode by checking for the presence of an `id` URL parameter.

**Form Sections:**

1. **Basic Information** — Title (EN/MR), Short Description (EN/MR), Long Description (EN/MR)
2. **Visual Identity** — Icon selector from Material Symbols library
3. **Pricing** — Price input with dynamic currency symbol prefix, Currency dropdown, Duration selector
4. **Features** — Comma-separated feature input for both EN and MR, parsed into array on submission
5. **Advanced Settings** — Free trial toggle, trial days, discount, active status, show price publicly, featured toggle

**Edit Mode Data Loading:**

When an `id` param is present, the form executes a `useEffect` that calls `getServiceById(id)`, then maps the response into the form state. Localized fields are unpacked from their `{ en, mr }` objects into separate form inputs (`titleEn`, `titleMr`). On submission, these are re-packed into the localized structure before sending to the API.

## Where Services Appear

| Location | Behavior |
|---|---|
| **Homepage** (`LocalBoostHomepage.jsx`) | Renders a grid of service cards fetched via `getServices()`. Displays title, short description, icon, and "Read More" links. |
| **Services Page** (`Services.jsx`) | Full listing with category filter tabs. Shows price using `formatCurrency()`, duration using `formatDuration()`, and a link to the detail page. |
| **Service Detail Page** (`ServiceDetail.jsx`) | Sticky pricing card, full description, features list, related services carousel. Fetches by ID using `getServiceById()`. |
| **Admin Dashboard** (`AdminDashboard.jsx`) | Services management table with edit/delete actions. |

---

# SECTION 6: TESTIMONIAL CMS

## Overview

The Testimonial CMS enables administrators to manage customer success stories. Testimonials are associated with services, support dual-language content, and can be individually controlled for homepage visibility and publication status.

## Admin CRUD Operations

| Action | Route | Description |
|---|---|---|
| List All | `/admin/commandcentre/testimonials` | Paginated list with status indicators |
| Create | `/admin/commandcentre/testimonials/create` | Dual-language form with service association |
| Edit | `/admin/commandcentre/testimonials/edit/:id` | Pre-populated edit form |
| Delete | Via listing page | Permanent deletion with confirmation |

## Testimonial Data Structure

| Field | Type | Required | Description |
|---|---|---|---|
| `customerName` | `String` | Yes | Name of the testimonial author |
| `businessName` | `String` | Yes | Name of the customer's business |
| `city` | `String` | No | City of the business |
| `profileImage` | `String` | No | URL to customer's profile photo |
| `serviceId` | `ObjectId` (ref: Service) | No | Associated service |
| `rating` | `Number` (1–5) | Yes | Star rating |
| `shortQuote` | `{ en: String, mr: String }` | Yes (en) | Brief quote (max 150 chars) |
| `fullStory` | `{ en: String, mr: String }` | No | Extended testimonial narrative |
| `resultTitle` | `{ en: String, mr: String }` | No | Headline of achieved result |
| `resultDescription` | `{ en: String, mr: String }` | No | Detailed result description |
| `published` | `Boolean` | No | Controls visibility (default: `false`) |
| `showOnHomepage` | `Boolean` | No | Display on homepage carousel (default: `true`) |
| `featured` | `Boolean` | No | Highlight with special styling (default: `false`) |
| `allowPublicView` | `Boolean` | No | Enable public access to full story (default: `true`) |
| `displayOrder` | `Number` | No | Sorting priority (default: `0`) |

## Homepage Synchronization

The homepage fetches testimonials through the `/testimonials/homepage` API endpoint, which returns only testimonials where `published === true` AND `showOnHomepage === true`. This allows administrators to curate exactly which testimonials appear on the homepage without affecting the full Success Stories listing.

## Success Story Expansion

Published testimonials with `allowPublicView === true` and a `fullStory` field are accessible as individual success story pages at `/success-stories/:id`. These pages display the complete narrative, results achieved, associated service information, and a call-to-action to explore the linked service.

---

# SECTION 7: LOCALIZATION SYSTEM

## Architecture Overview

LocalBoost supports two languages: **English (en)** and **Marathi (mr)**. The localization system has two distinct layers:

1. **Static Translations** — UI labels, button text, headings, and navigation items.
2. **Dynamic Translations** — Database content (services, testimonials) stored with per-language fields.

## Static Translation Layer

Static translations use a custom implementation inspired by react-i18next patterns, built with React Context.

### File Structure

```
frontend/src/i18n/
├── LanguageContext.jsx      # React.createContext for language state
├── LanguageProvider.jsx     # Provider component with persistence
├── useTranslation.js        # Custom hook: returns { t, language }
├── getLocalizedValue.js    # Utility for dynamic DB content
├── index.js                 # Re-exports: { LanguageProvider, useTranslation, getLocalizedValue }
└── translations/
    ├── en.json              # English strings (structured as nested objects)
    └── mr.json              # Marathi strings (matching structure)
```

### How It Works

1. `LanguageProvider` initializes language from `localStorage` (key: `language`), defaulting to `en`.
2. On language change, the provider persists the selection to `localStorage` and updates `document.documentElement.lang`.
3. Components import `useTranslation()` which returns a `t()` function and the current `language` string.
4. `t("homepage.heroTitle")` resolves a dot-notated key against the loaded translation JSON.

### Usage Example

```jsx
import { useTranslation } from '../i18n';

function MyComponent() {
  const { t, language } = useTranslation();
  return <h1>{t("homepage.heroTitle")}</h1>;
}
```

## Dynamic Translation Layer

Database content that needs localization is stored using a consistent object structure:

```json
{
  "en": "Website Development",
  "mr": "वेबसाइट डेव्हलपमेंट"
}
```

### Localized Fields by Collection

**Services Collection:**

| Field | Structure |
|---|---|
| `title` | `{ en: String, mr: String }` |
| `shortDescription` | `{ en: String, mr: String }` |
| `longDescription` | `{ en: String, mr: String }` |
| `features[]` | `[{ en: String, mr: String }]` |

**Testimonials Collection:**

| Field | Structure |
|---|---|
| `shortQuote` | `{ en: String, mr: String }` |
| `fullStory` | `{ en: String, mr: String }` |
| `resultTitle` | `{ en: String, mr: String }` |
| `resultDescription` | `{ en: String, mr: String }` |

### The `getLocalizedValue()` Utility

This function is the single point of resolution for all dynamic content. It handles three cases:

```javascript
getLocalizedValue(value, language)
```

1. **Plain string input**: Returns the string as-is (backward compatibility).
2. **Object input**: Tries `value[language]`, falls back to `value.en`, then to first available key.
3. **Null/undefined input**: Returns empty string.

This ensures the platform never crashes due to missing translations, and English always serves as the fallback.

### Admin Dual-Language Forms

The `ServiceForm.jsx` and `TestimonialForm.jsx` components present side-by-side input fields for English and Marathi content. The English field is always required; the Marathi field is optional. On form submission, the values are packed into the `{ en, mr }` object structure before being sent to the API.

### Language Toggle Component

The `LanguageToggle.jsx` component renders a visual switch on public pages. It reads the current language from context and calls `setLanguage()` to toggle between `en` and `mr`. The toggle is present on the Homepage, Services page, Service Detail page, Success Stories pages, and other public-facing pages.

---

# SECTION 8: MULTI-CURRENCY SYSTEM

## Supported Currencies

| Code | Symbol | Name |
|---|---|---|
| `INR` | ₹ | Indian Rupee (default) |
| `USD` | $ | United States Dollar |
| `EUR` | € | Euro |
| `GBP` | £ | British Pound |
| `AED` | د.إ | UAE Dirham |

## Database Schema

The `currency` field in the Service model is defined as:

```javascript
currency: {
  type: String,
  enum: ["INR", "USD", "EUR", "GBP", "AED"],
  default: "INR"
}
```

If no currency is specified when creating a service, it defaults to `INR`.

## Frontend Formatting

All currency display across the platform uses a centralized utility:

**`frontend/src/utils/formatCurrency.js`**

```javascript
export default function formatCurrency(value, currencyCode = 'INR') {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currencyCode,
    minimumFractionDigits: 0,
    maximumFractionDigits: 2,
  }).format(value);
}
```

This uses the browser's built-in `Intl.NumberFormat` API, which automatically handles:

- Correct symbol placement (₹999 vs $99 vs €120)
- Thousand separators
- Decimal formatting

### Where Currency Formatting Is Applied

| Component | Usage |
|---|---|
| `Services.jsx` | `formatCurrency(service.price, service.currency)` in card pricing |
| `ServiceDetail.jsx` | `formatCurrency(service.price, service.currency)` in sticky pricing card |
| `ServiceForm.jsx` | Dynamic symbol prefix in price input based on selected currency |

### ServiceForm Currency Input

The admin form dynamically changes the price input prefix symbol based on the selected currency:

```jsx
<span>{form.currency === 'INR' ? '₹' : form.currency === 'EUR' ? '€' : form.currency === 'GBP' ? '£' : form.currency === 'AED' ? 'د.إ' : '$'}</span>
```

The currency dropdown lists all five supported currencies with their symbols for clarity.

## Duration Display

Service duration uses a separate formatting utility:

**`frontend/src/utils/formatters.js`**

```javascript
export function formatDuration(duration) {
  const mapping = {
    "hourly": "Hourly", "daily": "Daily", "weekly": "Weekly",
    "monthly": "Monthly", "one-time": "One Time"
  };
  return mapping[duration.toLowerCase()] || duration;
}
```

## Future Possibilities

- Server-side currency conversion using exchange rate APIs
- User-preference currency display (show all prices in user's local currency)
- Regional pricing tiers (different base prices per currency)

---

# SECTION 9: COMMAND CENTRE

## Overview

The Command Centre is the administrative control panel of LocalBoost. It uses a persistent sidebar layout (`CommandCentreLayout.jsx`) with nested routes, providing a unified interface for managing all platform content.

**Base Route:** `/admin/commandcentre`

## Module Breakdown

### Businesses Module

**Route:** `/admin/commandcentre/businesses`
**Component:** `Businesses.jsx`
**Purpose:** Business verification queue management.

Administrators can:
- View all submitted business applications
- Filter by verification status (pending, approved, rejected)
- Approve or reject business applications
- View business details (name, category, city, contact, description)
- Add rejection reasons

The business verification workflow follows this state machine:

```
[User Submits] → pending → approved
                         → rejected (with reason)
```

### Testimonials Module

**Route:** `/admin/commandcentre/testimonials`
**Component:** `Testimonials.jsx`
**Purpose:** Manage customer testimonials and success stories.

Links to the `TestimonialForm` component for create and edit operations. Displays all testimonials with their publication status, homepage visibility flag, and featured flag.

### Email Campaigns Module

**Route:** `/admin/commandcentre/emailing`
**Component:** `Emailing.jsx`
**Purpose:** Email template management and campaign execution.

Currently a frontend-only implementation. Provides the UI framework for:
- Template gallery with preview
- Recipient selection
- Campaign scheduling
- Send history

### Settings Module

**Route:** `/admin/commandcentre/settings`
**Component:** `Settings.jsx`
**Purpose:** Platform-wide configuration.

Provides UI for managing platform settings. Currently frontend-implemented with placeholder data.

## Content Synchronization

All changes made through the Command Centre are immediately reflected on the public website because both systems read from the same MongoDB collections. When an admin publishes a testimonial, the homepage testimonial carousel will include it on the next page load. When a service is deactivated, it disappears from the public services listing immediately.

---

# SECTION 10: EMAIL MANAGEMENT SYSTEM

## Architecture Status

The email management system has a **frontend-complete** implementation with **backend integration pending**. The UI is fully built and functional; actual email sending requires backend development.

## Planned Email Templates

| Template | Trigger | Status |
|---|---|---|
| Welcome Email | User signup | Backend pending |
| Verification Approved | Business approved | Backend pending |
| Verification Rejected | Business rejected | Backend pending |
| Service Purchased | Payment confirmed | Backend pending |
| Follow Up | N days after registration | Backend pending |
| Promotional Broadcast | Manual admin trigger | Backend pending |

## Frontend Components

### Template Management (`CreateTemplate.jsx`)

A visual email template builder where administrators can:
- Define template name and subject line
- Compose HTML email body with preview
- Set template variables (customer name, business name, etc.)
- Save templates for reuse

### Campaign Manager (`Emailing.jsx`)

The campaign manager provides:
- Template selection from saved templates
- Recipient targeting (all users, specific segments, individual)
- Send mode (individual or broadcast)
- Campaign history and status tracking

## Backend Integration Points

When the backend intern implements the email system, the following endpoints will be needed:

| Endpoint | Method | Purpose |
|---|---|---|
| `/emails/templates` | GET | List all email templates |
| `/emails/templates` | POST | Create new template |
| `/emails/templates/:id` | PUT | Update template |
| `/emails/templates/:id` | DELETE | Delete template |
| `/emails/send` | POST | Send individual email |
| `/emails/broadcast` | POST | Send bulk email |
| `/emails/history` | GET | Retrieve send history |

The backend will use the `nodemailer` package (already installed as a dependency: `nodemailer@8.0.5`).

---

# SECTION 11: UNNATI AI ASSISTANT

## Overview

Unnati is the LocalBoost Growth Companion — a frontend assistant module designed to help users navigate the platform, discover services, understand pricing, and begin their business registration journey.

**Character Name:** Unnati
**Meaning:** Growth, Progress, Business Advancement
**Role:** Digital Growth Companion
**Personality:** Friendly, Professional, Intelligent, Encouraging, Business-focused

## Current Status

| Layer | Status |
|---|---|
| Frontend Architecture | Implemented |
| Static Guided Flows | Implemented |
| Backend API | Not Started |
| AI Integration | Not Started |

## Component Architecture

```
frontend/src/components/assistant/
├── AssistantProvider.jsx      # State management (Context)
├── AssistantPanel.jsx         # Chat window container
├── AssistantHeader.jsx        # Header with name, status, controls
├── AssistantMessages.jsx      # Message bubble renderer
├── AssistantQuickActions.jsx  # Clickable action buttons
├── AssistantInput.jsx         # Text input field
├── UnnatiWidget.jsx           # Floating trigger button
├── assistantConfig.js         # Flow definitions and static text
└── assistantStyles.css        # Custom keyframe animations
```

### AssistantProvider (State Management)

Manages all assistant state through React Context:

| State | Type | Description |
|---|---|---|
| `isOpen` | Boolean | Whether the panel is visible |
| `messages` | Array | Chat history with `{ id, role, content, timestamp }` objects |
| `typing` | Boolean | Show typing indicator |
| `quickActions` | Array | Currently visible action buttons |

Exposes methods:

| Method | Description |
|---|---|
| `toggleAssistant()` | Open/close the panel |
| `addMessage(role, content)` | Append a message to the chat |
| `handleMessage(text)` | Process free-text user input |
| `handleActionClick(action)` | Process guided flow selection |
| `resetChat()` | Clear history and restore initial state |

### Message Schema

All messages follow a consistent structure designed for future AI compatibility:

```javascript
{
  id: "msg-1749999999999",
  role: "assistant",  // or "user"
  content: "Hello, how can I help you?",
  timestamp: 1749999999999
}
```

When the AI backend is integrated, the same schema will be used. No frontend changes are required.

### Guided Flows

The assistant provides four pre-defined guided flows:

**Explore Services →** Website Development, Marketing, Branding, Automation (routes to `/services?category=...`)

**Pricing Help →** View Pricing, Compare Services, Request Custom Quote

**Register My Business →** Business Verification, Required Documents, Approval Process

**Contact Team →** Email Support, Call Support, WhatsApp Support

### Widget Visibility

The `UnnatiWidget` component checks the current route via `useLocation()` and hides itself on admin pages:

```javascript
const isHiddenRoute = location.pathname.startsWith('/admin') || location.pathname.startsWith('/commandcentre');
if (isHiddenRoute) return null;
```

### Tooltip System

Every 30 seconds, the widget displays a brief tooltip message that auto-dismisses after 5 seconds. This draws attention to the assistant without being intrusive.

### Responsive Design

- **Desktop**: Slide-in panel (380px wide, 600px tall) anchored to bottom-right
- **Mobile**: Full-screen drawer with slide-up animation

### The `embedded` Prop

`AssistantPanel` accepts an `embedded={true}` prop that strips out fixed positioning. This allows the same panel to be embedded directly inside a page layout (e.g., an onboarding flow or a dashboard sidebar) without any refactoring.

## Future AI Integration

When the AI intern begins work, the integration point is a single function in `AssistantProvider.jsx`:

```javascript
// CURRENT (static response)
const handleMessage = useCallback((content) => {
  addMessage('user', content);
  setTyping(true);
  setTimeout(() => {
    setTyping(false);
    addMessage('assistant', "AI features are coming soon...");
  }, 1500);
}, [addMessage]);

// FUTURE (API integration)
const handleMessage = useCallback(async (content) => {
  addMessage('user', content);
  setTyping(true);
  const response = await fetch('/api/assistant/chat', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ messages, newMessage: content })
  });
  const data = await response.json();
  setTyping(false);
  addMessage('assistant', data.reply);
}, [addMessage, messages]);
```

**Future Endpoint:** `POST /assistant/chat`

---

# SECTION 12: DATABASE DOCUMENTATION

## Database

- **Engine:** MongoDB
- **ODM:** Mongoose 9.4.1
- **Database Name:** `localboost`

## Collections

### Users Collection

| Field | Type | Required | Unique | Default | Description |
|---|---|---|---|---|---|
| `_id` | ObjectId | Auto | Yes | Auto | MongoDB primary key |
| `name` | String | No | No | — | User's full name |
| `email` | String | No | Yes | — | Login email address |
| `password` | String | No | No | — | Bcrypt-hashed password |
| `phone` | String | No | Yes | — | Contact phone number |
| `isEmailVerified` | Boolean | No | No | `false` | Email verification status |
| `emailToken` | String | No | No | — | Email verification token |
| `role` | String | No | No | `"user"` | User role (user/admin) |
| `createdAt` | Date | Auto | No | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | No | Auto | Mongoose timestamp |

### Services Collection

| Field | Type | Required | Unique | Default | Description |
|---|---|---|---|---|---|
| `_id` | ObjectId | Auto | Yes | Auto | MongoDB primary key |
| `title.en` | String | Yes | No | — | English title |
| `title.mr` | String | No | No | — | Marathi title |
| `shortDescription.en` | String | Yes | No | — | English short description |
| `shortDescription.mr` | String | No | No | — | Marathi short description |
| `longDescription.en` | String | Yes | No | — | English full description |
| `longDescription.mr` | String | No | No | — | Marathi full description |
| `price` | Number | Yes | No | — | Service price |
| `currency` | String (enum) | No | No | `"INR"` | Currency code |
| `duration` | String (enum) | Yes | No | — | Billing cycle |
| `features` | Array of `{en, mr}` | Yes | No | — | Feature list |
| `category` | String | No | No | `"general"` | Service category |
| `isActive` | Boolean | No | No | `true` | Public visibility |
| `createdAt` | Date | Auto | No | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | No | Auto | Mongoose timestamp |

**Enums:**
- `currency`: `["INR", "USD", "EUR", "GBP", "AED"]`
- `duration`: `["hourly", "daily", "weekly", "monthly", "one-time"]`

### Businesses Collection

| Field | Type | Required | Unique | Default | Description |
|---|---|---|---|---|---|
| `_id` | ObjectId | Auto | Yes | Auto | MongoDB primary key |
| `userId` | ObjectId (ref: User) | Yes | No | — | Submitting user (indexed) |
| `serviceId` | ObjectId (ref: Service) | Yes | No | — | Selected service (indexed) |
| `businessName` | String | Yes | No | — | Business name |
| `category` | String | Yes | No | — | Business category |
| `description` | String | Yes | No | — | Business description |
| `address` | String | Yes | No | — | Physical address |
| `city` | String | Yes | No | — | City |
| `whatsappNumber` | String | Yes | No | — | WhatsApp contact |
| `verificationStatus` | String (enum) | Yes | No | `"pending"` | Approval state (indexed) |
| `rejectionReason` | String | No | No | `""` | Reason if rejected |
| `createdAt` | Date | Auto | No | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | No | Auto | Mongoose timestamp |

**Enums:**
- `verificationStatus`: `["pending", "approved", "rejected"]`

**Indexes:**
- `userId` (for user lookups)
- `serviceId` (for service association lookups)
- `verificationStatus` (for admin queue filtering)

### Testimonials Collection

| Field | Type | Required | Unique | Default | Description |
|---|---|---|---|---|---|
| `_id` | ObjectId | Auto | Yes | Auto | MongoDB primary key |
| `customerName` | String | Yes | No | — | Customer name |
| `businessName` | String | Yes | No | — | Business name |
| `city` | String | No | No | — | Business city |
| `profileImage` | String | No | No | — | Profile image URL |
| `serviceId` | ObjectId (ref: Service) | No | No | — | Associated service |
| `rating` | Number (1–5) | Yes | No | — | Star rating |
| `shortQuote.en` | String | Yes | No | — | English quote (max 150) |
| `shortQuote.mr` | String | No | No | — | Marathi quote (max 150) |
| `fullStory.en` | String | No | No | — | English full story |
| `fullStory.mr` | String | No | No | — | Marathi full story |
| `resultTitle.en` | String | No | No | — | English result headline |
| `resultTitle.mr` | String | No | No | — | Marathi result headline |
| `resultDescription.en` | String | No | No | — | English result detail |
| `resultDescription.mr` | String | No | No | — | Marathi result detail |
| `published` | Boolean | No | No | `false` | Publication status |
| `showOnHomepage` | Boolean | No | No | `true` | Homepage carousel visibility |
| `featured` | Boolean | No | No | `false` | Featured highlight |
| `allowPublicView` | Boolean | No | No | `true` | Public story access |
| `displayOrder` | Number | No | No | `0` | Sort priority |
| `createdAt` | Date | Auto | No | Auto | Mongoose timestamp |
| `updatedAt` | Date | Auto | No | Auto | Mongoose timestamp |

## Entity Relationships

```
User (1) ──────── (N) Business
Service (1) ──── (N) Business
Service (1) ──── (N) Testimonial
```

- A **User** can submit multiple **Business** applications (one per service).
- A **Service** can have multiple **Business** registrations.
- A **Service** can have multiple **Testimonials** associated with it.
- A **Testimonial** optionally references a **Service** via `serviceId`.

## Future Collections (Planned)

| Collection | Purpose |
|---|---|
| `EmailTemplates` | Store reusable email templates |
| `EmailCampaigns` | Track sent campaigns and delivery status |
| `AdminUsers` | Separate admin user management (currently role-based in Users) |
| `AssistantConversations` | Persist AI assistant chat history |
| `Analytics` | Aggregate platform usage metrics |

---

# SECTION 13: FRONTEND–BACKEND DEPENDENCY MATRIX

This section maps every feature to its frontend and backend implementation status.

| Feature | Frontend Status | Backend Status | Notes |
|---|---|---|---|
| **Authentication (Login/Signup)** | Implemented | Implemented | JWT-based auth with email verification |
| **Email Verification** | Implemented | Implemented | Token-based verification via nodemailer |
| **Services CRUD** | Implemented | Implemented | Full create/read/update/delete with admin middleware |
| **Services Public Display** | Implemented | Implemented | API: `GET /services`, `GET /services/:id` |
| **Testimonials CRUD** | Implemented | Implemented | Full CRUD with public/homepage filter endpoints |
| **Testimonials Public Display** | Implemented | Implemented | API: `GET /testimonials/public`, `GET /testimonials/homepage` |
| **Business Registration** | Implemented | Implemented | API: `POST /business` (protected) |
| **Business Verification** | Implemented | Implemented | API: `PUT /business/:id` (admin only) |
| **Localization (Static)** | Implemented | N/A | Frontend-only via translation JSON files |
| **Localization (Dynamic)** | Implemented | Implemented | Schema supports `{ en, mr }` objects |
| **Multi-Currency** | Implemented | Implemented | Schema enum + `formatCurrency()` utility |
| **Duration Enum** | Implemented | Implemented | Schema enum + `formatDuration()` utility |
| **Unnati Assistant** | Implemented | **Not Started** | Future: `POST /assistant/chat` |
| **Email Templates** | Implemented | **Not Started** | Future: Email template CRUD API |
| **Email Sending** | Implemented | **Not Started** | Future: Individual + broadcast endpoints |
| **Analytics Dashboard** | UI Shell Only | **Not Started** | Future: Aggregation APIs |
| **Platform Settings** | UI Shell Only | **Not Started** | Future: Settings read/write API |
| **User Dashboard** | Implemented | Partial | Business status fetch works; needs expansion |

### Critical Backend Dependencies

The following features are **blocked** until backend implementation:

1. **Unnati AI Chatbot** — Needs `POST /assistant/chat` endpoint and AI model integration.
2. **Email Campaigns** — Needs template storage, SMTP configuration, and send/broadcast endpoints.
3. **Analytics** — Needs aggregation pipelines for service views, signups, conversions.
4. **Settings** — Needs a Settings model and CRUD API for platform configuration.

---

# SECTION 14: DEPLOYMENT

## Current Architecture

LocalBoost is deployed as a **monorepo** where the backend Express server serves the frontend as static files.

```
Production Request Flow:

Browser → Render.com → Express Server → /services  → API Handler
                                      → /auth      → API Handler
                                      → /* (other) → frontend/dist/index.html
```

## Frontend Build Process

```bash
cd frontend
npm install
npm run build        # Produces frontend/dist/
```

Vite compiles the React application into static assets in `frontend/dist/`. The backend serves these files using `express.static`.

## Backend Deployment

```bash
cd backend
npm install
npm start            # Runs: node server.js
```

### Static File Serving

In `server.js`, after all API routes are registered:

```javascript
const path = require("path");
app.use(express.static(path.join(__dirname, "../frontend/dist")));
app.use((req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist", "index.html"));
});
```

The catch-all middleware uses `app.use()` (not `app.get("*")`) to avoid `path-to-regexp` compatibility issues with Express 5 on Node.js v24+.

## Environment Variables

### Backend (`backend/.env`)

| Variable | Description | Example |
|---|---|---|
| `PORT` | Server port | `5000` |
| `MONGO_URI` | MongoDB connection string | `mongodb+srv://user:pass@cluster.mongodb.net/localboost` |
| `JWT_SECRET` | JWT signing secret | `your-secret-key` |
| `EMAIL_USER` | SMTP email address | `noreply@localboost.com` |
| `EMAIL_PASS` | SMTP password/app password | `your-email-password` |

### Frontend (`frontend/.env.production`)

| Variable | Description | Example |
|---|---|---|
| `VITE_API_URL` | Backend API base URL | `https://localboost-api.onrender.com` |

## Deployment Platform: Render

| Setting | Value |
|---|---|
| Build Command | `npm install` (in backend directory) |
| Start Command | `npm start` |
| Node Version | Detected automatically (v24+) |
| Root Directory | `backend` |

### Pre-Deployment Checklist

1. Run `cd frontend && npm run build` locally and commit `frontend/dist/` to the repository.
2. Verify all environment variables are set in Render dashboard.
3. Confirm `MONGO_URI` points to production MongoDB Atlas cluster.
4. Confirm `VITE_API_URL` in `frontend/.env.production` points to the correct backend URL.
5. Verify Express version compatibility (v5.2.1 — requires `app.use()` for catch-all, not `app.get("*")`).

### Known Deployment Consideration

Express 5 uses a newer `path-to-regexp` library that rejects wildcard patterns like `app.get("*")` and `app.get("/*")`. The catch-all route must use `app.use((req, res) => {...})` instead. This is already implemented in the current codebase.

---

# SECTION 15: KNOWN ISSUES & FUTURE ROADMAP

## Known Issues

| Issue | Severity | Description |
|---|---|---|
| Marathi translations need professional review | Medium | Machine-translated content needs native speaker verification |
| Email system is frontend-only | Medium | Templates and campaigns exist in UI but do not send actual emails |
| Analytics dashboard shows placeholder data | Low | Dashboard UI exists but no real data aggregation |
| Unnati avatar depends on file presence | Low | Widget requires `public/unnati-mascot.png` to display correctly |

## Roadmap

### Phase 1: Current MVP (Complete)

- Public website with dynamic services and testimonials
- Admin dashboard with service and testimonial CRUD
- Command Centre for business verification
- Bilingual support (English + Marathi)
- Multi-currency pricing (INR, USD, EUR, GBP, AED)
- Unnati Assistant frontend framework
- Deployment on Render

### Phase 2: AI Assistant Integration

- Backend chatbot API (`POST /assistant/chat`)
- Intent classification for service recommendations
- Conversation persistence (MongoDB collection)
- Context-aware responses based on user browsing history
- Handoff to human support for complex queries

### Phase 3: Email Automation

- SMTP integration with nodemailer
- Template storage in MongoDB
- Triggered emails (welcome, verification, follow-up)
- Broadcast campaigns with recipient targeting
- Email open/click tracking

### Phase 4: Business Analytics

- Service view tracking
- Conversion funnel metrics (view → register → onboard)
- Monthly active user reports
- Business growth dashboards
- Revenue tracking per service

### Phase 5: Recommendation Engine

- Service recommendations based on business category
- Personalized homepage content
- Similar service suggestions on detail pages
- Trending services based on registration volume
- AI-powered business growth suggestions via Unnati

---

# SECTION 16: INTERN HANDOVER GUIDE

## Frontend Intern

### Responsibilities

- Maintain and extend all React components in `frontend/src/`
- Ensure design consistency with the existing LocalBoost visual identity
- Build new pages as product requirements evolve
- Optimize performance (code splitting, lazy loading)
- Maintain responsive design across all breakpoints

### Pending Tasks

1. Add user profile management page
2. Implement service comparison feature
3. Build payment integration UI (when backend provides payment API)
4. Add notification system UI
5. Review and improve mobile responsiveness across all pages
6. Implement proper loading states and error boundaries

### Important Files

| File | Why It Matters |
|---|---|
| `App.jsx` | All routes are defined here |
| `main.jsx` | Context providers are nested here |
| `LocalBoostHomepage.jsx` | Largest component (38KB), contains entire homepage |
| `AdminDashboard.jsx` | Largest admin component (51KB), multiple tabs |
| `ServiceForm.jsx` | Complex multi-section form with dual-language support |
| `i18n/getLocalizedValue.js` | All dynamic content rendering depends on this |
| `utils/formatCurrency.js` | All price display depends on this |

### Critical Warnings

- **Never hardcode text** — All user-facing strings must go through `t()` or `getLocalizedValue()`.
- **Never hardcode currency symbols** — Always use `formatCurrency()`.
- **Never hardcode duration labels** — Always use `formatDuration()`.
- **Preserve the design language** — Use existing colors (`#1B2A5E` primary, `#1DB887` secondary), typography (Bricolage Grotesque), and spacing patterns.
- **Test both languages** — Toggle to Marathi and verify every new component renders correctly.

---

## Backend Intern

### Responsibilities

- Maintain and extend all Express routes and controllers
- Implement new API endpoints as required
- Ensure data validation and security
- Build the email sending system
- Prepare the AI assistant API endpoint

### Pending Tasks

1. Implement email template CRUD API
2. Implement email sending via nodemailer (individual + broadcast)
3. Create `POST /assistant/chat` endpoint for AI integration
4. Build analytics aggregation pipelines
5. Implement platform settings API
6. Add rate limiting and input sanitization
7. Implement proper error handling middleware

### Important Files

| File | Why It Matters |
|---|---|
| `server.js` | Application entry point, route registration, static file serving |
| `models/Service.js` | Service schema with localization and currency enums |
| `models/Testimonial.js` | Testimonial schema with complex localization structure |
| `models/Business.js` | Business schema with verification workflow |
| `routes/serviceRoutes.js` | Protected admin routes for service management |
| `middleware/authMiddleware.js` | JWT verification middleware |
| `middleware/adminMiddleware.js` | Role-based admin access control |

### Critical Warnings

- **Express 5 is in use** — Do not use `app.get("*")` or `app.get("/*")` for catch-all routes. Use `app.use()` instead.
- **Localization structure** — All text fields that may need translation must use `{ en: String, mr: String }` objects, not plain strings.
- **Mongoose 9** — Some APIs have changed from Mongoose 8. Check the Mongoose 9 migration guide.
- **The catch-all static file handler must be the LAST middleware** — Registering any route after `app.use((req, res) => res.sendFile(...))` will make it unreachable.

---

## AI Intern

### Responsibilities

- Integrate AI/LLM capabilities into the Unnati Assistant
- Build the `POST /assistant/chat` backend endpoint
- Implement intent classification and response generation
- Design conversation flows that augment (not replace) the existing guided flows

### Pending Tasks

1. Choose AI/LLM provider (OpenAI, Google AI, or self-hosted)
2. Build `POST /assistant/chat` endpoint in Express
3. Implement conversation context management
4. Create a knowledge base about LocalBoost services for grounding
5. Build intent classifier for routing queries
6. Implement conversation persistence (save to MongoDB)
7. Add fallback to guided flows when AI confidence is low

### Integration Point

The **only** function you need to modify is `handleMessage()` in `AssistantProvider.jsx`:

```javascript
// Replace the setTimeout mock with an actual API call:
const handleMessage = useCallback(async (content) => {
  addMessage('user', content);
  setTyping(true);

  try {
    const response = await fetch('/api/assistant/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        messages: messages.map(m => ({ role: m.role, content: m.content })),
        newMessage: content
      })
    });
    const data = await response.json();
    setTyping(false);
    addMessage('assistant', data.reply);
  } catch {
    setTyping(false);
    addMessage('assistant', 'Sorry, I could not process that. Please try again.');
  }
}, [addMessage, messages]);
```

### Message Schema

Both the frontend and your API must use:

```json
{
  "role": "user" | "assistant",
  "content": "message text"
}
```

### Critical Warnings

- **Do not modify the UI components** — The chat panel, message bubbles, and quick actions are already built. Your work is exclusively on the backend and the single `handleMessage()` function.
- **Preserve guided flows** — AI responses should coexist with the existing button-based guided flows, not replace them.
- **Respect the assistant's personality** — Unnati is friendly, professional, and business-focused. Not a general-purpose chatbot.

---

## QA Intern

### Responsibilities

- Test all user flows end-to-end
- Verify cross-browser compatibility
- Test responsive design across device sizes
- Validate localization completeness
- Report and document bugs

### Testing Checklist

| Area | Test Cases |
|---|---|
| **Authentication** | Sign up, login, email verification, invalid credentials |
| **Services** | Browse, filter by category, view detail, check pricing display |
| **Business Registration** | Full form submission, validation errors, status page |
| **Testimonials** | View public testimonials, success story pages |
| **Localization** | Switch language, verify all pages render in Marathi, check fallback behavior |
| **Currency** | Create services in different currencies, verify display on all pages |
| **Admin** | Create/edit/delete services, manage testimonials, verify business queue |
| **Assistant** | Open/close widget, use guided flows, type free text, verify mobile drawer |
| **Responsive** | Test homepage, services, detail pages at 320px, 768px, 1024px, 1440px |
| **Deployment** | Direct URL navigation (e.g., entering `/services` directly), refresh behavior |

### Critical Test Scenarios

1. **Service with missing Marathi translation** — Should fall back to English, never show blank or crash.
2. **Currency display with AED** — The `د.إ` symbol uses right-to-left characters; verify it displays correctly.
3. **Admin route protection** — Navigating to `/admin` without authentication should not expose admin functionality.
4. **Express 5 routing** — Verify direct URL access to any route works in production (not just via navigation).
5. **Unnati on admin pages** — The floating widget must NOT appear on `/admin` or `/admin/commandcentre` routes.

---

# SECTION 17: ARCHITECTURE DIAGRAMS

## System Architecture

```mermaid
graph TB
    subgraph "Client Browser"
        A["React SPA<br/>(Vite Build)"]
    end

    subgraph "Render.com"
        B["Express Server<br/>(Node.js v24)"]
        B -->|"Static Files"| A
    end

    subgraph "MongoDB Atlas"
        C["Users"]
        D["Services"]
        E["Businesses"]
        F["Testimonials"]
    end

    A -->|"API Calls"| B
    B -->|"Mongoose ODM"| C
    B -->|"Mongoose ODM"| D
    B -->|"Mongoose ODM"| E
    B -->|"Mongoose ODM"| F
```

## Database Entity Relationship

```mermaid
erDiagram
    USER ||--o{ BUSINESS : submits
    SERVICE ||--o{ BUSINESS : "selected for"
    SERVICE ||--o{ TESTIMONIAL : "associated with"

    USER {
        ObjectId _id PK
        String name
        String email UK
        String password
        String phone UK
        Boolean isEmailVerified
        String emailToken
        String role
    }

    SERVICE {
        ObjectId _id PK
        Object title
        Object shortDescription
        Object longDescription
        Number price
        String currency
        String duration
        Array features
        String category
        Boolean isActive
    }

    BUSINESS {
        ObjectId _id PK
        ObjectId userId FK
        ObjectId serviceId FK
        String businessName
        String category
        String description
        String address
        String city
        String whatsappNumber
        String verificationStatus
        String rejectionReason
    }

    TESTIMONIAL {
        ObjectId _id PK
        String customerName
        String businessName
        String city
        ObjectId serviceId FK
        Number rating
        Object shortQuote
        Object fullStory
        Object resultTitle
        Object resultDescription
        Boolean published
        Boolean showOnHomepage
        Boolean featured
        Number displayOrder
    }
```

## Localization Flow

```mermaid
flowchart LR
    subgraph "Static Content"
        A["en.json / mr.json"] --> B["LanguageProvider"]
        B --> C["useTranslation()"]
        C --> D["t('key')"]
    end

    subgraph "Dynamic Content"
        E["MongoDB Document<br/>{en: '...', mr: '...'}"] --> F["API Response"]
        F --> G["getLocalizedValue(value, lang)"]
        G --> H["Resolved String"]
    end

    I["LanguageToggle<br/>Component"] -->|"setLanguage()"| B
    B -->|"language"| G
```

## Services CMS Flow

```mermaid
flowchart TD
    A["Admin navigates to<br/>/admin/service/new"] --> B["ServiceForm.jsx<br/>(Create Mode)"]
    C["Admin navigates to<br/>/admin/service/edit/:id"] --> D["ServiceForm.jsx<br/>(Edit Mode)"]

    D -->|"useEffect: getServiceById(id)"| E["Load existing data"]
    E --> F["Pre-populate form"]

    B --> G["Admin fills form"]
    F --> G

    G --> H["Submit"]
    H -->|"Create"| I["POST /services"]
    H -->|"Update"| J["PUT /services/:id"]

    I --> K["Service saved to MongoDB"]
    J --> K

    K --> L["Appears on Homepage"]
    K --> M["Appears on /services"]
    K --> N["Appears on /service/:id"]
```

## Testimonial CMS Flow

```mermaid
flowchart TD
    A["Admin opens<br/>Command Centre"] --> B["Testimonials Module"]
    B --> C["View All Testimonials"]
    C --> D{"Action?"}

    D -->|"Create"| E["TestimonialForm<br/>(Create Mode)"]
    D -->|"Edit"| F["TestimonialForm<br/>(Edit Mode)"]
    D -->|"Delete"| G["DELETE /testimonials/:id"]

    E --> H["Fill dual-language form"]
    F --> H

    H --> I["Submit"]
    I -->|"Create"| J["POST /testimonials"]
    I -->|"Update"| K["PUT /testimonials/:id"]

    J --> L["Saved to MongoDB"]
    K --> L

    L -->|"published && showOnHomepage"| M["Homepage Carousel"]
    L -->|"published && allowPublicView"| N["/success-stories"]
    L -->|"published"| O["/success-stories/:id"]
```

## Unnati Assistant Flow

```mermaid
flowchart TD
    A["User clicks<br/>floating widget"] --> B["AssistantPanel opens"]
    B --> C["Welcome message<br/>+ Quick Actions"]

    C --> D{"User action?"}

    D -->|"Click Quick Action"| E["handleActionClick()"]
    D -->|"Type message"| F["handleMessage()"]

    E --> G{"Has sub-flow?"}
    G -->|"Yes"| H["Show sub-options"]
    G -->|"No: route"| I["Navigate to page"]
    G -->|"No: action"| J["Open external link"]

    H --> D

    F --> K["Add user message"]
    K --> L["Show typing indicator"]
    L --> M{"AI Available?"}

    M -->|"No (current)"| N["Static placeholder response"]
    M -->|"Yes (future)"| O["POST /assistant/chat"]
    O --> P["AI response"]

    N --> Q["Add assistant message"]
    P --> Q
```

---

# Appendix A: API Reference

## Authentication

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/auth/signup` | None | Register new user |
| POST | `/auth/login` | None | Login and receive JWT |
| GET | `/auth/verify-email/:token` | None | Verify email address |

## Services

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/services` | None | List all active services |
| GET | `/services/:id` | None | Get service by ID |
| POST | `/services` | Admin | Create new service |
| PUT | `/services/:id` | Admin | Update service |
| DELETE | `/services/:id` | Admin | Delete service |

## Businesses

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| POST | `/business` | User | Submit business application |
| GET | `/business/my` | User | Get current user's business |
| GET | `/business` | Admin | List all businesses |
| PUT | `/business/:id` | Admin | Update verification status |

## Testimonials

| Method | Endpoint | Auth | Description |
|---|---|---|---|
| GET | `/testimonials/public` | None | Get published testimonials |
| GET | `/testimonials/homepage` | None | Get homepage testimonials |
| GET | `/testimonials` | None | Get all testimonials |
| GET | `/testimonials/:id` | None | Get testimonial by ID |
| POST | `/testimonials` | None* | Create testimonial |
| PUT | `/testimonials/:id` | None* | Update testimonial |
| DELETE | `/testimonials/:id` | None* | Delete testimonial |

*Note: Testimonial routes currently lack auth middleware. This should be added by the backend intern.

---

# Appendix B: Backend Dependencies

| Package | Version | Purpose |
|---|---|---|
| `express` | 5.2.1 | Web server framework |
| `mongoose` | 9.4.1 | MongoDB ODM |
| `cors` | 2.8.6 | Cross-origin resource sharing |
| `dotenv` | 17.4.1 | Environment variable management |
| `bcrypt` | 6.0.0 | Password hashing |
| `jsonwebtoken` | 9.0.3 | JWT authentication |
| `nodemailer` | 8.0.5 | Email sending (configured, partially used) |
| `nodemon` | 3.1.14 | Development auto-restart (dev dependency) |

---

# SECTION 18: MVP SCOPE & RELEASE CHECKLIST

## MVP Definition

The Minimum Viable Product (MVP) for LocalBoost is defined as the feature set required to demonstrate a complete digital services B2B portal in a live demo. The MVP must prove:

1. A public visitor can browse services and understand the platform.
2. A visitor can register, verify their email, and submit a business application.
3. An administrator can create services, manage businesses, and publish testimonials.
4. The platform functions in both English and Marathi.
5. Multi-currency pricing renders correctly.

## MVP Feature Checklist

| # | Feature | Status | Blocking? |
|---|---|---|---|
| 1 | Homepage loads with dynamic services and testimonials | Done | — |
| 2 | Services listing page with category filter | Done | — |
| 3 | Service detail page with pricing card | Done | — |
| 4 | User signup with email/password | Done | — |
| 5 | Email verification flow | Done | — |
| 6 | User login with JWT token | Done | — |
| 7 | Business registration form (requires login) | Done | — |
| 8 | Business status tracking page | Done | — |
| 9 | Admin dashboard with service CRUD | Done | — |
| 10 | Command Centre business verification queue | Done | — |
| 11 | Testimonial CRUD via Command Centre | Done | — |
| 12 | Language switcher (EN/MR) | Done | — |
| 13 | Multi-currency pricing (INR/USD/EUR/GBP/AED) | Done | — |
| 14 | Unnati Assistant (guided flows only) | Done | — |
| 15 | About page | Done | — |
| 16 | How It Works page | Done | — |
| 17 | Success Stories listing and detail pages | Done | — |
| 18 | Production deployment on Render | Done | — |

## Pending Before Demo

| # | Task | Priority | Owner |
|---|---|---|---|
| 1 | Seed at least 4–6 services in the production database | High | Frontend/Admin |
| 2 | Seed at least 3 published testimonials with `showOnHomepage: true` | High | Frontend/Admin |
| 3 | Create one admin user in production MongoDB (role: `"admin"`) | Critical | Backend |
| 4 | Verify email verification link uses production URL, not `localhost:5173` | Critical | Backend |
| 5 | Review Marathi translations with a native speaker | Medium | Team |
| 6 | Upload Unnati mascot image to `frontend/public/unnati-mascot.png` | Medium | Frontend |
| 7 | Test all routes via direct URL entry in production | High | QA |
| 8 | Verify CORS allows the production frontend origin | High | Backend |

---

# SECTION 19: LOCAL DEVELOPMENT SETUP GUIDE

This section walks a brand-new team member through setting up the entire LocalBoost platform from scratch on their local machine.

## Prerequisites

Before starting, make sure the following are installed:

| Tool | Minimum Version | How to Check | Download |
|---|---|---|---|
| Node.js | v18+ (v24 recommended) | `node --version` | https://nodejs.org |
| npm | v9+ | `npm --version` | Comes with Node.js |
| Git | Any | `git --version` | https://git-scm.com |
| MongoDB Atlas Account | N/A | N/A | https://cloud.mongodb.com |
| Code Editor | Any | N/A | VS Code recommended |

## Step 1: Clone the Repository

```bash
git clone https://github.com/Parikshit006/Local_Business_Digital_Platform2.git
cd Local_Business_Digital_Platform2
```

You now have two directories inside the project root:

```
Local_Business_Digital_Platform2/
├── backend/       ← Express API server
├── frontend/      ← React (Vite) application
├── .env           ← Root-level env (optional, backend reads its own)
└── LOCALBOOST_DOCUMENTATION.md
```

## Step 2: Set Up MongoDB Atlas (Detailed Walkthrough)

### 2.1 — Create a MongoDB Atlas Account

1. Go to **https://cloud.mongodb.com** and click **"Try Free"**.
2. Sign up with Google or email/password.
3. Complete the onboarding questionnaire (select "Learning" or "Building a project").

### 2.2 — Create a Cluster

1. After logging in, you land on the **Database Deployments** page.
2. Click **"Build a Database"** (or **"Create"** if it's your first time).
3. Choose the **M0 Free Tier** (shared cluster). This is sufficient for development and MVP demos.
4. Select a **Cloud Provider**: AWS, Google Cloud, or Azure. Any is fine.
5. Select a **Region** closest to your location (e.g., `Mumbai (ap-south-1)` for India).
6. Click **"Create Deployment"**.
7. Wait 1–3 minutes for the cluster to provision.

### 2.3 — Create a Database User

1. After cluster creation, Atlas prompts you to create a **Database User**.
2. Choose **Username and Password** authentication.
3. Enter a username (e.g., `localboost_dev_user`).
4. Enter a strong password. **Write it down** — you will need it for the connection string.
   - Avoid special characters (`@`, `#`, `/`, `%`) in the password to prevent URL encoding issues.
5. Click **"Create Database User"**.

### 2.4 — Configure Network Access

1. Go to **Security → Network Access** in the left sidebar.
2. Click **"Add IP Address"**.
3. For development, click **"Allow Access from Anywhere"** (adds `0.0.0.0/0`).
   - For production, restrict this to your server's IP address.
4. Click **"Confirm"**.

### 2.5 — Get Your Connection String

1. Go back to **Database → Clusters**.
2. Click **"Connect"** on your cluster.
3. Select **"Drivers"** (Connect your application).
4. Choose **Driver**: Node.js, **Version**: 6.0 or later.
5. Copy the connection string. It will look like:

```
mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
```

### 2.6 — Customize the Connection String

Replace the placeholders:

```
mongodb+srv://localboost_dev_user:YourPassword123@cluster0.xxxxx.mongodb.net/Local_Business_Portal2?retryWrites=true&w=majority&appName=Cluster0
```

| Placeholder | Replace With |
|---|---|
| `<username>` | Your database username (e.g., `localboost_dev_user`) |
| `<password>` | Your database password (e.g., `YourPassword123`) |
| (after `.net/`) | Add your database name: `Local_Business_Portal2` |

**Important:** The database name goes between `.net/` and `?retryWrites`. If you omit it, Mongoose will create a default `test` database.

## Step 3: Configure Environment Variables

### 3.1 — Backend Environment File

Create the file `backend/.env`:

```env
# ============================================
# LOCALBOOST BACKEND ENVIRONMENT VARIABLES
# ============================================

# --- Server ---
PORT=5000

# --- MongoDB ---
# Replace with your MongoDB Atlas connection string from Step 2.6
MONGO_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@cluster0.xxxxx.mongodb.net/Local_Business_Portal2?retryWrites=true&w=majority&appName=Cluster0

# --- Authentication ---
# Generate a random string for JWT signing (minimum 32 characters)
# You can generate one with: node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
JWT_SECRET=your_random_secret_key_here_minimum_32_characters
JWT_EXPIRES_IN=1h

# --- Email (Gmail SMTP) ---
# Used for email verification during user signup
# For Gmail, you need an App Password (not your regular password)
# Generate at: https://myaccount.google.com/apppasswords
EMAIL_USER=your_gmail_address@gmail.com
EMAIL_PASS=your_gmail_app_password
```

### How to Generate a Gmail App Password

1. Go to **https://myaccount.google.com/apppasswords**
2. Sign in to your Google account.
3. If prompted, enable **2-Step Verification** first (required for app passwords).
4. Under "App passwords", select **"Mail"** and **"Windows Computer"** (or "Other").
5. Click **"Generate"**.
6. Google will display a **16-character password** (e.g., `weswmtdmwjvgxafv`).
7. Copy this password and paste it as the `EMAIL_PASS` value.
8. **Do NOT use your regular Gmail password** — it will not work.

### How to Generate a JWT Secret

Run this command in your terminal:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

This outputs a 64-character hexadecimal string. Copy it and use it as your `JWT_SECRET`.

### 3.2 — Frontend Environment File (Production Only)

The frontend only needs an environment variable when building for production deployment. During local development, Vite's dev server proxies API calls to `http://localhost:5000` by default (configured in `serviceApi.js` and `testimonialApi.js`).

For production, create `frontend/.env.production`:

```env
# ============================================
# LOCALBOOST FRONTEND ENVIRONMENT (PRODUCTION)
# ============================================

# The deployed backend URL (Render, Railway, Heroku, etc.)
VITE_API_URL=https://your-backend-url.onrender.com
```

**How this is used in code:**

```javascript
// frontend/src/api/serviceApi.js
const BASE_URL = `${import.meta.env.VITE_API_URL || "http://localhost:5000"}/services`;
```

During `npm run dev`, `VITE_API_URL` is undefined, so it defaults to `http://localhost:5000`.
During `npm run build`, Vite reads from `.env.production` and injects the production URL.

## Step 4: Install Dependencies

Open **two terminal windows** (or split terminals).

### Terminal 1 — Backend

```bash
cd backend
npm install
```

This installs the following production dependencies:

| Package | Purpose |
|---|---|
| `express@5.2.1` | Web server framework |
| `mongoose@9.4.1` | MongoDB ODM |
| `cors@2.8.6` | Cross-origin request handling |
| `dotenv@17.4.1` | Read `.env` file |
| `bcrypt@6.0.0` | Password hashing |
| `jsonwebtoken@9.0.3` | JWT token generation/verification |
| `nodemailer@8.0.5` | Send emails via SMTP |

And the dev dependency:

| Package | Purpose |
|---|---|
| `nodemon@3.1.14` | Auto-restart server on file changes |

### Terminal 2 — Frontend

```bash
cd frontend
npm install
```

This installs React, Vite, Tailwind CSS, React Router, and all build tooling.

## Step 5: Start the Development Servers

### Terminal 1 — Start Backend

```bash
cd backend
npm run dev
```

**Expected output:**

```
[nodemon] starting `node server.js`
MongoDB Connected
Server running
```

If you see `MongoDB Connected`, your `.env` file is correctly configured. The backend is now running on **http://localhost:5000**.

**If you see an error:**
- `MongoServerError: bad auth` → Wrong username or password in `MONGO_URI`.
- `ECONNREFUSED` → Network Access not configured in Atlas (Step 2.4).
- `Cannot find module` → Run `npm install` again.

### Terminal 2 — Start Frontend

```bash
cd frontend
npm run dev
```

**Expected output:**

```
  VITE v8.0.8  ready in 500 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/
```

Open **http://localhost:5173** in your browser. You should see the LocalBoost homepage.

## Step 6: Create an Admin User

By default, all new signups get the role `"user"`. To access the Admin Dashboard and Command Centre, you need to manually promote a user to `"admin"` in MongoDB.

### Option A: Via MongoDB Atlas UI

1. Go to **Database → Browse Collections** in MongoDB Atlas.
2. Select the `Local_Business_Portal2` database.
3. Click on the `users` collection.
4. Find the user document you want to promote.
5. Click the **pencil icon** (Edit Document).
6. Change the `role` field from `"user"` to `"admin"`.
7. Click **Update**.

### Option B: Via MongoDB Shell (mongosh)

```javascript
// Connect to your database
// Then run:
db.users.updateOne(
  { email: "your_admin_email@example.com" },
  { $set: { role: "admin" } }
)
```

### Option C: Via a One-Time Script

Create a file `backend/promote_admin.js`:

```javascript
require("dotenv").config();
const mongoose = require("mongoose");
const User = require("./models/User");

async function promoteAdmin() {
  await mongoose.connect(process.env.MONGO_URI);
  
  const result = await User.updateOne(
    { email: "your_admin_email@example.com" },
    { $set: { role: "admin" } }
  );
  
  console.log("Updated:", result.modifiedCount, "user(s)");
  process.exit(0);
}

promoteAdmin().catch(console.error);
```

Run it:

```bash
cd backend
node promote_admin.js
```

## Step 7: Verify the Full Setup

After completing all steps, verify these workflows:

| # | Test | How to Verify |
|---|---|---|
| 1 | Homepage loads | Open `http://localhost:5173` |
| 2 | Backend is connected | Check terminal for `MongoDB Connected` |
| 3 | Services API works | Visit `http://localhost:5000/services` in browser (should return `[]` or JSON array) |
| 4 | Signup works | Register a new account via `/sign-in` |
| 5 | Email verification works | Check your inbox for the verification email |
| 6 | Login works | Log in with your verified account |
| 7 | Admin Dashboard | Navigate to `/admin` (requires admin role) |
| 8 | Command Centre | Navigate to `/admin/commandcentre` |
| 9 | Create a service | Go to `/admin/service/new` and fill out the form |
| 10 | Service appears on homepage | Refresh `/` — your new service should be visible |
| 11 | Language toggle | Click the language toggle — UI should switch to Marathi |

---

# SECTION 20: DEPLOYMENT GUIDE (STEP-BY-STEP)

## Deployment Platform: Render.com

LocalBoost is deployed as a single **Web Service** on Render, where the Express backend serves both the API and the compiled frontend static files.

## Step 1: Prepare the Frontend Build

Before deploying, you must compile the React application into static files:

```bash
cd frontend
npm run build
```

This creates the `frontend/dist/` directory containing `index.html`, CSS, and JS bundles. **Commit this directory to Git.**

```bash
git add frontend/dist
git commit -m "Build frontend for production"
git push origin main
```

## Step 2: Create a Render Web Service

1. Go to **https://dashboard.render.com**.
2. Click **"New +"** → **"Web Service"**.
3. Connect your **GitHub** account if not already connected.
4. Select the repository: `Local_Business_Digital_Platform2`.
5. Configure the service:

| Setting | Value |
|---|---|
| **Name** | `localboost-api` (or your preferred name) |
| **Region** | Choose closest to your users |
| **Branch** | `main` |
| **Root Directory** | `backend` |
| **Runtime** | Node |
| **Build Command** | `npm install` |
| **Start Command** | `npm start` |
| **Instance Type** | Free (for MVP) |

## Step 3: Set Environment Variables on Render

In the Render dashboard for your service, go to **Environment** and add:

| Key | Value | Description |
|---|---|---|
| `PORT` | `5000` | Server port (Render may override this) |
| `MONGO_URI` | `mongodb+srv://...` | Your full MongoDB Atlas connection string |
| `JWT_SECRET` | `your_secret_key` | Same value as your local `.env` |
| `JWT_EXPIRES_IN` | `1h` | Token expiration time |
| `EMAIL_USER` | `your@gmail.com` | Gmail address for sending emails |
| `EMAIL_PASS` | `your_app_password` | Gmail app password |

**Important:** Do NOT add the `NODE_ENV` variable. Render sets this automatically.

## Step 4: Update Frontend Production URL

Before building the frontend, make sure `frontend/.env.production` has the correct backend URL:

```env
VITE_API_URL=https://your-service-name.onrender.com
```

Then rebuild:

```bash
cd frontend
npm run build
git add frontend/dist
git commit -m "Update production API URL"
git push origin main
```

## Step 5: Fix the Email Verification Link

**Critical Issue:** The auth controller currently hardcodes `localhost:5173` for verification emails:

```javascript
// backend/controllers/authController.js, line 41
const verifyLink = `http://localhost:5173/verify-email/${emailToken}`;
```

For production, this must be updated to your deployed URL:

```javascript
const verifyLink = `https://your-service-name.onrender.com/verify-email/${emailToken}`;
```

**Better approach** — Use an environment variable:

```javascript
const BASE_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const verifyLink = `${BASE_URL}/verify-email/${emailToken}`;
```

Then add `FRONTEND_URL=https://your-service-name.onrender.com` to your Render environment variables.

## Step 6: Deploy

Push your code to the `main` branch. Render will automatically:

1. Detect the push.
2. Run `npm install` in the `backend` directory.
3. Start the server with `npm start` (which runs `node server.js`).

Monitor the **Logs** tab in Render for:

```
MongoDB Connected
Server running
```

## Step 7: Verify Production

| Test | URL |
|---|---|
| Homepage | `https://your-service-name.onrender.com/` |
| Services API | `https://your-service-name.onrender.com/services` |
| Direct route access | `https://your-service-name.onrender.com/about` |
| Admin | `https://your-service-name.onrender.com/admin` |

## Known Deployment Issues

### Express 5 Wildcard Route Error

**Error:**
```
PathError [TypeError]: Missing parameter name at index 2: /*
```

**Cause:** Express 5 uses a strict `path-to-regexp` library that rejects `app.get("*")` and `app.get("/*")`.

**Fix (already applied):** Use `app.use()` middleware instead:

```javascript
// CORRECT — works with Express 5 + Node v24
app.use((req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist", "index.html"));
});
```

### Render Free Tier Cold Starts

The free tier spins down after 15 minutes of inactivity. The first request after a cold start takes 30–60 seconds. This is normal for free-tier deployment and not a bug.

---

# SECTION 21: COMPLETE API ENDPOINT REFERENCE

## Currently Implemented Endpoints

### Authentication (`/auth`)

| Method | Endpoint | Auth Required | Request Body | Response |
|---|---|---|---|---|
| POST | `/auth/signup` | No | `{ name, email, password, phone }` | `{ message }` + sends verification email |
| POST | `/auth/login` | No | `{ email, password }` | `{ message, token, user: { _id, name, email, role } }` |
| GET | `/auth/verify-email/:token` | No | — | `{ message }` |

### Services (`/services`)

| Method | Endpoint | Auth Required | Request Body | Response |
|---|---|---|---|---|
| GET | `/services` | No | — | Array of all services |
| GET | `/services/:id` | No | — | Single service object |
| POST | `/services` | Admin | Service object (see schema) | Created service |
| PUT | `/services/:id` | Admin | Updated fields | Updated service |
| DELETE | `/services/:id` | Admin | — | Deletion confirmation |

### Businesses (`/business`)

| Method | Endpoint | Auth Required | Request Body | Response |
|---|---|---|---|---|
| POST | `/business` | User | `{ serviceId, businessName, category, description, address, city, whatsappNumber }` | Created business |
| GET | `/business/my` | User | — | Current user's business |
| GET | `/business` | Admin | — | Array of all businesses |
| PUT | `/business/:id` | Admin | `{ verificationStatus, rejectionReason }` | Updated business |

### Testimonials (`/testimonials`)

| Method | Endpoint | Auth Required | Request Body | Response |
|---|---|---|---|---|
| GET | `/testimonials/public` | No | — | Published testimonials |
| GET | `/testimonials/homepage` | No | — | Testimonials with `showOnHomepage: true` |
| GET | `/testimonials` | No | — | All testimonials |
| GET | `/testimonials/:id` | No | — | Single testimonial |
| POST | `/testimonials` | No* | Testimonial object | Created testimonial |
| PUT | `/testimonials/:id` | No* | Updated fields | Updated testimonial |
| DELETE | `/testimonials/:id` | No* | — | Deletion confirmation |

> **Security Note:** Testimonial write operations (POST, PUT, DELETE) currently lack authentication middleware. The backend intern should add `protect` and `adminOnly` middleware to these routes before production release.

## Endpoints Required for MVP Completion

These endpoints are **not yet built** but are needed for full feature parity:

| Method | Endpoint | Purpose | Priority |
|---|---|---|---|
| POST | `/assistant/chat` | AI assistant conversation | Phase 2 |
| GET | `/emails/templates` | List email templates | Phase 3 |
| POST | `/emails/templates` | Create email template | Phase 3 |
| PUT | `/emails/templates/:id` | Update email template | Phase 3 |
| DELETE | `/emails/templates/:id` | Delete email template | Phase 3 |
| POST | `/emails/send` | Send individual email | Phase 3 |
| POST | `/emails/broadcast` | Send bulk email | Phase 3 |
| GET | `/emails/history` | Email send history | Phase 3 |
| GET | `/analytics/overview` | Platform statistics | Phase 4 |
| GET | `/settings` | Read platform settings | Phase 4 |
| PUT | `/settings` | Update platform settings | Phase 4 |

## Authentication Flow

```
1. User submits signup form
   → POST /auth/signup
   → Server creates User with isEmailVerified: false
   → Server sends verification email with token link

2. User clicks email link
   → GET /auth/verify-email/:token
   → Server sets isEmailVerified: true

3. User logs in
   → POST /auth/login
   → Server verifies email is verified
   → Server returns JWT token

4. Frontend stores JWT in localStorage
   → All protected API calls include header:
     Authorization: Bearer <token>

5. Backend middleware chain:
   protect()     → Extracts and verifies JWT → sets req.user
   adminOnly()   → Checks req.user.role === "admin"
```

---

# SECTION 22: DATA FLOW ARCHITECTURE

## Request Lifecycle

```
┌─────────────────────────────────────────────────────────┐
│                      BROWSER                             │
│                                                          │
│  React SPA (Vite)                                       │
│  ├── Pages (LocalBoostHomepage, Services, etc.)         │
│  ├── API Layer (serviceApi.js, testimonialApi.js)       │
│  │     ↓ fetch() calls                                  │
│  │     BASE_URL = VITE_API_URL || "http://localhost:5000"│
│  └── Context Providers (Language, Assistant)             │
└────────────────────────┬────────────────────────────────┘
                         │ HTTP (JSON)
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   EXPRESS SERVER                         │
│                                                          │
│  server.js                                               │
│  ├── cors()                — Allow cross-origin         │
│  ├── express.json()        — Parse JSON body            │
│  ├── /auth/*               — authRoutes.js              │
│  │     └── authController  — signup, login, verify      │
│  ├── /services/*           — serviceRoutes.js           │
│  │     └── ServiceController — CRUD + admin middleware  │
│  ├── /business/*           — businessRoutes.js          │
│  │     └── businessController — submit, verify, list    │
│  ├── /testimonials/*       — testimonialRoutes.js       │
│  │     └── testimonialController — CRUD + public filters│
│  ├── express.static()      — Serve frontend/dist/       │
│  └── catch-all middleware  — Serve index.html for SPA   │
└────────────────────────┬────────────────────────────────┘
                         │ Mongoose ODM
                         ▼
┌─────────────────────────────────────────────────────────┐
│                   MONGODB ATLAS                          │
│                                                          │
│  Database: Local_Business_Portal2                        │
│  ├── users           — User accounts + auth tokens      │
│  ├── services        — Digital service catalog          │
│  ├── businesses      — Business applications            │
│  └── testimonials    — Customer success stories         │
└─────────────────────────────────────────────────────────┘
```

## How the Frontend Reads Dynamic Content

```
Page Load (e.g., /services)
    │
    ▼
Services.jsx component mounts
    │
    ▼
useEffect() calls getServices() from serviceApi.js
    │
    ▼
fetch("http://localhost:5000/services") or fetch("https://prod.onrender.com/services")
    │
    ▼
Express routes request to ServiceController.getAllServices()
    │
    ▼
Mongoose query: Service.find({ isActive: true })
    │
    ▼
MongoDB returns array of service documents
    │
    ▼
Response JSON sent to frontend
    │
    ▼
Services.jsx receives data, calls:
  - getLocalizedValue(service.title, language)     → resolved title string
  - formatCurrency(service.price, service.currency) → "₹2,999"
  - formatDuration(service.duration)                → "Monthly"
    │
    ▼
React renders service cards to the DOM
```

## How Localization Resolves at Runtime

```
User selects "Marathi" via LanguageToggle
    │
    ▼
LanguageProvider.setLanguage("mr")
    │
    ▼
language state updates → context re-renders consumers
    │
    ├── Static content: t("navbar.services") → looks up mr.json → "सेवा"
    │
    └── Dynamic content: getLocalizedValue(service.title, "mr")
            │
            ▼
        service.title = { en: "Website Builder", mr: "वेबसाइट बिल्डर" }
            │
            ▼
        Returns: "वेबसाइट बिल्डर"
            │
            ▼
        If mr is missing → falls back to "Website Builder" (en)
```

---

# SECTION 23: TROUBLESHOOTING GUIDE

## Common Issues and Fixes

### Issue: `MongoDB Connected` does not appear

**Symptoms:** Server starts but immediately crashes or hangs.

**Possible Causes:**

| Cause | Fix |
|---|---|
| Wrong password in `MONGO_URI` | Double-check the password in Atlas → Database Access |
| IP not whitelisted | Go to Atlas → Network Access → Add your IP or `0.0.0.0/0` |
| Missing `.env` file | Ensure `backend/.env` exists and is not in `.gitignore` on local |
| Typo in connection string | Copy fresh from Atlas → Connect → Drivers |

### Issue: Frontend shows empty services/testimonials

**Symptoms:** Pages load but no data appears.

**Possible Causes:**

| Cause | Fix |
|---|---|
| No data in database | Seed services and testimonials via Admin Dashboard |
| Wrong `VITE_API_URL` | Check `frontend/.env.production` points to correct backend |
| CORS blocking | Ensure `cors()` middleware is configured in `server.js` |
| Backend not running | Check terminal for `Server running` message |

### Issue: `Cannot GET /services` in production

**Symptoms:** Direct URL navigation shows a blank page or error.

**Fix:** Ensure the catch-all middleware exists at the end of `server.js`:

```javascript
app.use((req, res) => {
  res.sendFile(path.resolve(__dirname, "../frontend/dist", "index.html"));
});
```

### Issue: Email verification link points to localhost

**Symptoms:** User clicks verification email but it opens `http://localhost:5173/...`

**Fix:** In `backend/controllers/authController.js` line 41, replace:

```javascript
const verifyLink = `http://localhost:5173/verify-email/${emailToken}`;
```

With:

```javascript
const BASE_URL = process.env.FRONTEND_URL || "http://localhost:5173";
const verifyLink = `${BASE_URL}/verify-email/${emailToken}`;
```

Then add `FRONTEND_URL` to your production environment variables.

### Issue: Admin dashboard returns 403

**Symptoms:** Logged-in user cannot access `/admin` features.

**Fix:** The user's `role` field in MongoDB must be `"admin"`. See Section 19, Step 6 for how to promote a user.

### Issue: `PathError: Missing parameter name` on Render

**Symptoms:** Deployment crashes on start.

**Fix:** Express 5 rejects `app.get("*")` and `app.get("/*")`. Use `app.use()` instead. This is already fixed in the current codebase.

### Issue: Tailwind styles not applying

**Symptoms:** Components render but without styling.

**Fix:** Ensure `frontend/postcss.config.js` and `frontend/tailwind.config.js` exist and are correctly configured. Run `npm run build` to verify no build errors.

---

*End of Documentation*

*LocalBoost — Project C72 — Digital Services B2B Portal*
*Confidential — Internal Use Only*
