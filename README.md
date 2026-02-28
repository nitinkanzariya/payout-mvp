# 💸 Payout Management MVP

A full-stack **Payout Management System** with role-based access control (RBAC), vendor management, payout workflows, and audit trails.

## 🏗️ Tech Stack

| Layer        | Technology                                       |
| ------------ | ------------------------------------------------ |
| **Frontend** | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| **Backend**  | Node.js, Express 5, Mongoose (MongoDB ODM)       |
| **Database** | MongoDB Atlas (Free Tier)                        |
| **Auth**     | JWT (JSON Web Tokens), bcryptjs                  |
| **Security** | Helmet, CORS, Rate Limiting, HPP                 |

## 📁 Project Structure

```
payout-mvp/
├── backend/                  # Express API server
│   ├── config/               # DB connection & app config
│   ├── controllers/          # Route handlers
│   ├── middlewares/           # Auth, RBAC, error handling, rate limiting
│   ├── models/               # Mongoose schemas (User, Vendor, Payout, PayoutAudit)
│   ├── routes/               # API route definitions
│   ├── services/             # Business logic layer
│   ├── utils/                # Constants, logger, helpers
│   ├── validators/           # express-validator rules
│   ├── seed.js               # Database seeder (safe — won't delete existing data)
│   └── server.js             # App entry point
│
├── frontend/                 # Next.js application
│   ├── app/                  # App router pages & components
│   │   ├── login/            # Login page
│   │   ├── dashboard/        # Dashboard
│   │   ├── vendors/          # Vendor list & add vendor
│   │   └── payouts/          # Payout list, create, detail view
│   └── public/               # Static assets
│
└── README.md
```

## 🚀 Getting Started

### Prerequisites

- **Node.js** v18+ (recommended v20+)
- **npm** v9+
- **MongoDB Atlas** account (free tier) — or a local MongoDB instance

### 1. Clone the Repository

```bash
git clone <your-repo-url>
cd payout-mvp
```

### 2. Backend Setup

```bash
cd backend
npm install
```

**Create a `.env` file** in the `backend/` directory:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/?appName=<AppName>
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=24h
CORS_ORIGINS=http://localhost:3000
```

> Replace `MONGODB_URI` with your actual MongoDB Atlas connection string.

### 3. Seed the Database

```bash
npm run seed
```

This will create the default users **only if they don't already exist** (safe to run multiple times):

| Email              | Password | Role        |
| ------------------ | -------- | ----------- |
| `ops@demo.com`     | `ops123` | **OPS**     |
| `finance@demo.com` | `fin123` | **FINANCE** |

### 4. Start the Backend

```bash
npm run dev
```

The API server will start on **http://localhost:5000**.

### 5. Frontend Setup

Open a **new terminal**:

```bash
cd frontend
npm install
```

### 6. Start the Frontend

```bash
npm run dev
```

The frontend will start on **http://localhost:3000**.

---

## 🔗 API Endpoints

All endpoints are prefixed with `/api`.

| Method | Endpoint                   | Auth | Role(s)      | Description                            |
| ------ | -------------------------- | ---- | ------------ | -------------------------------------- |
| POST   | `/api/auth/login`          | ❌   | —            | Login & receive JWT token              |
| GET    | `/api/vendors`             | ✅   | OPS, FINANCE | List all vendors                       |
| POST   | `/api/vendors`             | ✅   | OPS, FINANCE | Create a new vendor                    |
| GET    | `/api/payouts`             | ✅   | OPS, FINANCE | List payouts (filter by status/vendor) |
| POST   | `/api/payouts`             | ✅   | OPS          | Create a new payout (Draft)            |
| GET    | `/api/payouts/:id`         | ✅   | OPS, FINANCE | Get payout details + audit trail       |
| POST   | `/api/payouts/:id/submit`  | ✅   | OPS          | Submit payout (Draft → Submitted)      |
| POST   | `/api/payouts/:id/approve` | ✅   | FINANCE      | Approve payout (Submitted → Approved)  |
| POST   | `/api/payouts/:id/reject`  | ✅   | FINANCE      | Reject payout (Submitted → Rejected)   |
| GET    | `/api/health`              | ❌   | —            | Health check                           |

## 👥 Roles & Permissions

### OPS

- Create payouts (starts as **Draft**)
- Submit payouts (**Draft → Submitted**)
- View all payouts and vendors
- Manage vendors (create)

### FINANCE

- Approve submitted payouts (**Submitted → Approved**)
- Reject submitted payouts (**Submitted → Rejected**, reason mandatory)
- View all payouts and vendors

### Status Flow

```
Draft  →  Submitted  →  Approved
                     →  Rejected (reason required)
```

> **No status jumping allowed.** A payout cannot go from Draft directly to Approved.

## 📋 Key Features

- **JWT Authentication** — Secure token-based login
- **Server-side RBAC** — Role enforcement on every endpoint (not just UI)
- **Input Validation** — express-validator on all write operations
- **Audit Trail** — Every payout action (CREATED / SUBMITTED / APPROVED / REJECTED) is logged with user and timestamp
- **Consistent Error Responses** — Uniform `{ success, message, data }` response format
- **Security Hardened** — Helmet, CORS, rate limiting, HPP protection
- **Safe Seeding** — Seed script creates users only if they don't exist; won't delete existing data

## 🛠️ Available Scripts

### Backend (`/backend`)

| Script        | Command        | Description                          |
| ------------- | -------------- | ------------------------------------ |
| Start (dev)   | `npm run dev`  | Start the Express server             |
| Start (prod)  | `npm start`    | Start the Express server             |
| Seed database | `npm run seed` | Seed default users (safe/idempotent) |

### Frontend (`/frontend`)

| Script       | Command         | Description              |
| ------------ | --------------- | ------------------------ |
| Dev server   | `npm run dev`   | Start Next.js dev server |
| Build        | `npm run build` | Create production build  |
| Start (prod) | `npm start`     | Start production server  |
| Lint         | `npm run lint`  | Run ESLint               |
