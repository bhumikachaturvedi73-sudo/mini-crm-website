# 🎯 WAV: Lead Pipeline — Cold Email Prospecting System
## Developer & User Documentation

Welcome to the comprehensive documentation for **WAV: Lead Pipeline (WAV: Outreach)**. This document serves as a complete reference guide for user onboarding, features walkthrough, technical architecture, and API endpoints, ready to be incorporated into your product website or developer portal.

---

## 🧭 1. Executive Summary & Value Proposition

In the B2B sales landscape, finding high-quality local leads is easy, but identifying who needs services and reaching out to them efficiently is incredibly challenging. **WAV: Lead Pipeline** bridges this gap. 

Designed specifically for agency outreach and local business prospecting (optimized for Indian markets), WAV processes raw Google Maps or Bing Maps scraped data to automatically score, categorize, and prioritize cold outreach.

### Why WAV?
* **Lead Qualification in Seconds**: Instantly ranks leads based on cold email viability and website quality.
* **Intelligent Outbox Control**: Prevents domain blacklisting by queueing emails across multiple SMTP profiles with daily limits.
* **Auto-generated Copywriting**: Dynamic, custom-built templates that pre-populate variables such as the prospect's category, city, and business name.
* **Command-Center Dashboard**: Dense, dark-mode visual statistics powered by Next.js and FastAPI to give sales teams full operational control.

---

## 📊 2. Core Features & Functional Specs

### 2.1 Robust CSV Upload & Column Mapping
Different maps scrapers export data with different headers. Instead of forcing users to pre-format their files, WAV features a **Dynamic Header Mapper**:
1. **Header Parsing**: Reads the first row of any uploaded CSV (`POST /api/upload/parse-headers`).
2. **Interactive Mapping UI**: Allows mapping arbitrary scraper columns (e.g., `company_name`, `ratings`, `mail`) to standard WAV fields (`Name`, `Address`, `Category`, `Website`, `Phone`, `Emails`, `Rating`, `Socials`).
3. **Pipeline Import**: Standardizes data, cleans formatting errors, extracts locations, and processes lead scores in a single transaction.

### 2.2 Intelligent Lead Scoring Model
WAV uses a specialized, multi-factor ranking model designed to prioritize businesses that need website optimization or redesigns:

| Website Status | Base Score | Priority Indicator |
| :--- | :--- | :--- |
| **Website Not Working** | **98** | High priority: Needs urgent fixes |
| **No Website** | **95** | High priority: Greenfield opportunity |
| **Directory Listing Only** | **88** | Medium priority: Relies on yellow pages |
| **Social Media Only** | **85** | Medium priority: Lacks professional site |
| **Free / Suspicious Domain** | **82** | Medium priority: Uses free hosts (Wix, blogspot) |
| **Outdated Website** | **78** | Medium priority: Older styling/tech |
| **Basic Website (Wix/Carrd)** | **72** | Medium/Low priority: Basic template |
| **Modern Website** | **45** | Low priority: Low probability of sale |
| **Unknown** | **60** | Medium/Low priority |

**Scoring Adjustments (Applied to Base Score):**
* **Establishment Bonus (+3)**: Applied if Google Rating is $\ge 4.0$, indicating a highly rated business worth targeting.
* **Social Presence Bonus (+2)**: Applied if Facebook, Instagram, or Twitter is present (makes finding the decision-maker easier).
* **Direct Route Bonus (+1)**: Applied if a valid email address is found in the record.
* **No Email Penalty (-10)**: Deducted if no email is found (increases outreach friction).
* **No Phone Penalty (-5)**: Deducted if no phone number is available.

**Automatic Priority Tiers:**
* **HIGH** (Score $\ge 90$): Immediate, personalized outreach.
* **MEDIUM** (Score 70–89): Batch personalized outreach.
* **LOW** (Score $< 70$): Standard cold email drip.

### 2.3 Address Parsing & Category Standardization
* **Indian State Mapping**: Automatically translates shorthand postal codes and abbreviations (e.g., "MH" to "Maharashtra", "DL" to "Delhi") from full address strings.
* **Category Normalization**: Resolves hundreds of scraper categories into high-level targets (e.g., standardizes `orthodontist`, `periodontist`, `oral surgeon` into `Dental Clinic` and `ayurved` to `Ayurvedic Clinic`).

---

## 🛠️ 3. User Guide & Interface Walkthrough

### 3.1 📊 Command Dashboard
The dashboard displays aggregated, real-time metrics across campaigns:
* **KPI Metric Cards**: Total Leads, High/Medium/Low priority leads counts, Email/Phone availability percentage, and Average Lead Score.
* **Status Distribution**: Recharts-powered graphs displaying the proportion of different website classifications and outreach stages.
* **Geographic & Category Breakdowns**: Top 10 cities and top 10 categories ranked by lead density.

### 3.2 🏆 Ranked Leads Table
* **Color-Coded Scores**: Visual indicators (Red for High, Yellow for Medium, Blue for Low priority) help prioritize.
* **Search & Filters**: Search leads by business name, category, or city.
* **Lead Details Panel**: Drawer showing history logs, notes creation, contact info, and website screenshots/status checks.

### 3.3 📋 Kanban Pipeline Board
Tracks active conversations using a drag-and-drop workflow:
* **Stages**: `New` $\rightarrow$ `Contacted` $\rightarrow$ `Followed Up` $\rightarrow$ `Responded` $\rightarrow$ `Converted` $\rightarrow$ `Lost`.
* **Instant Database Updates**: Dragging cards triggers background API requests to log time-stamped status transitions.

### 3.4 📧 Outbound Senders & Template Builder
* **SMTP Senders**: Set up multiple Gmail or custom SMTP accounts using Secure App Passwords. Each sender can be configured with an independent daily send limit to avoid spam filters.
* **Template Manager**: Supports creating and editing templates for Email and WhatsApp outreach. Pre-configured with dynamic placeholder tokens:
  - `[Business Name]`
  - `[First Name]`
  - `[Category]`
  - `[City]`
* **Smart Queueing**: Users select leads, pick a sender and a template, and bulk queue them. The system automatically populates dynamic tokens per lead.

---

## ⚙️ 4. Technical Architecture Reference

### 4.1 System Topology
WAV uses a decoupled, high-performance web architecture:

```
┌────────────────────────────────────────────────────────────────┐
│                        BROWSER (Client)                        │
│   Next.js (App Router)  ·  React  ·  TypeScript               │
│   Tailwind CSS v4  ·  shadcn/ui  ·  Recharts  ·  Lucide       │
└──────────────────────────┬─────────────────────────────────────┘
                           │  HTTP / REST
┌──────────────────────────▼─────────────────────────────────────┐
│                        BACKEND (API)                           │
│   FastAPI (Python)  ·  Uvicorn  ·  python-jose  ·  Passlib    │
└──────────────────────────┬─────────────────────────────────────┘
                           │  psycopg2 / SQL
┌──────────────────────────▼─────────────────────────────────────┐
│                        DATABASE                                │
│   PostgreSQL (Neon serverless)  ·  SQLite (local dev)          │
└────────────────────────────────────────────────────────────────┘
```

### 4.2 Tech Stack Table

| Component | Technology | Description |
| :--- | :--- | :--- |
| **Frontend Framework** | Next.js (15+) | React Framework utilizing the App Router |
| **Styling Engine** | Tailwind CSS v4 | CSS-native utility styling with zero config |
| **Design System** | shadcn/ui (Base UI) | Zero-radius design system custom tailored for WAV |
| **Backend Framework**| FastAPI (Python) | High-performance asynchronous API framework |
| **DB adapter** | psycopg2-binary | Python adapter for serverless PostgreSQL connection |
| **Local Database** | SQLite | Local dev database (`leadpipeline.db`) |
| **Production DB** | PostgreSQL | Serverless database hosted on Neon |
| **Data Processing** | pandas | Custom mapping pipelines and CSV ingestion |
| **Auth Cryptography** | python-jose / passlib | JWT tokens & bcrypt password hashing |

---

## 🔌 5. REST API Documentation

All API requests require the standard header: `Authorization: Bearer <JWT_TOKEN>` unless they are marked as public.

### 5.1 Authentication

#### Authenticate User
* **Endpoint**: `POST /api/auth/login`
* **Public**: Yes
* **Request Body**:
  ```json
  {
    "user_id": "admin",
    "password": "securepassword"
  }
  ```
* **Success Response (200)**:
  ```json
  {
    "access_token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...",
    "token_type": "bearer",
    "user": { "id": "admin" }
  }
  ```

---

### 5.2 Dashboard & Statistics

#### Fetch Dashboard Stats
* **Endpoint**: `GET /api/dashboard/stats`
* **Query Parameters**: `campaign_id` (optional, integer)
* **Success Response (200)**:
  ```json
  {
    "total": 145,
    "high": 34,
    "medium": 76,
    "low": 35,
    "with_email": 92,
    "with_phone": 120,
    "avg_score": 78.4,
    "status_counts": {
      "No Website": 45,
      "Website Not Working": 12,
      "Outdated Website": 30,
      "Modern Website": 58
    },
    "outreach_counts": {
      "New": 102,
      "Contacted": 23,
      "Converted": 20
    },
    "city_counts": [["Mumbai", 42], ["Delhi", 31]],
    "category_counts": [["Dental Clinic", 38], ["Pharmacy", 22]],
    "recent_leads": []
  }
  ```

---

### 5.3 CSV Upload & Ingestion Pipeline

#### Parse CSV Headers (First step of upload)
* **Endpoint**: `POST /api/upload/parse-headers`
* **Request Body**: Multipart form data with a `file` field.
* **Success Response (200)**:
  ```json
  {
    "headers": ["Business Name", "Address", "Category", "URL", "Phone Number", "Email List", "Google Rating"]
  }
  ```

#### Process CSV Upload (Second step of upload)
* **Endpoint**: `POST /api/upload/process`
* **Request Body** (Form-Data):
  * `campaign_name`: Name of the campaign.
  * `mappings_json`: JSON string mapping CSV headers to standard fields:
    ```json
    {
      "name": "Business Name",
      "address": "Address",
      "category": "Category",
      "website": "URL",
      "phone": "Phone Number",
      "email": "Email List",
      "rating": "Google Rating"
    }
    ```
  * `file`: The raw CSV file payload.
* **Success Response (200)**:
  ```json
  {
    "campaign_id": 12,
    "total_leads": 150,
    "stats": {
      "total": 150,
      "high": 35,
      "medium": 70,
      "low": 45
    }
  }
  ```

---

### 5.4 Lead Outreach & Queue Management

#### Bulk Queue Leads
* **Endpoint**: `POST /api/queue/bulk`
* **Request Body**:
  ```json
  {
    "lead_ids": [101, 102, 103],
    "sender_id": 1,
    "template_id": 4
  }
  ```
* **Success Response (200)**:
  ```json
  {
    "success_count": 3,
    "duplicate_count": 0
  }
  ```

#### Force Send Queue Item Immediately
* **Endpoint**: `POST /api/queue/send-now/{queue_id}`
* **Success Response (200)**:
  ```json
  {
    "status": "sent"
  }
  ```

---

## 🎨 6. Brand & Visual Design System

WAV enforces a **B2B command center** design system. Unlike typical landing pages, it prioritizes density, visibility, high-contrast indicators, and zero border radius.

### 🎨 Color Palette Tokens
* **Primary Accent**: Neon Lime (`#a6ff00` / `hsl(79 100% 50%)`) — Used exclusively for primary actions, success frames, and active navigation nodes.
* **Apple Red**: Red (`#fa233b`) — Used for high-priority alerts and critical performance issues.
* **Midnight Background**: Deep Gunmetal (`#181b25`) — The core dark canvas background.
* **Slate Cards**: Secondary Deep Grey (`#1c202b`) — The overlay container background.
* **Sharp Contrast Borders**: Dark Gray (`#2a2e3b`) — Outline borders replacing shadows.

### 📐 Structural Rule: Zero-Radius Policy
To present a sharp, modern CLI-to-GUI aesthetic, all interactive components must configure:
```css
--radius: 0rem;
```
All buttons, tables, dialog panels, and visual cards are completely square. Rounded shapes are strictly limited to user profile avatars or micro-pills containing numeric statistics.
