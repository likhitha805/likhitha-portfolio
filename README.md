# Likhitha — Full-Stack AI & ML Personal Portfolio

A production-quality, full-stack futuristic dark-themed personal portfolio for **Likhitha**, a final-year Computer Science student specializing in **Artificial Intelligence & Machine Learning**.

Built with a **React + Vite + Tailwind CSS + Framer Motion + Three.js** frontend and a **Node.js + Express + MongoDB (Mongoose)** REST API backend, complete with a **JWT-protected Admin Dashboard**, **dynamic content management**, **resume upload/download**, **image uploads**, and **contact form with Nodemailer email notifications**.

---

## Tech Stack

### Frontend (`/frontend`)
- **React 18 + Vite**
- **Tailwind CSS** (custom obsidian/navy palette, electric cyan/blue/purple accents, glassmorphism)
- **Framer Motion** (scroll-triggered reveals, page transitions, scroll progress bar)
- **Three.js / React Three Fiber / Drei** (interactive 3D neural particle cloud & wireframe core)
- **Lucide React** (crisp UI icons)
- **React Router DOM v6** (public portfolio, project case study pages, protected admin dashboard)
- **Axios** (API client with JWT interceptor and clean error handling)
- **React Hook Form** (validated contact & admin auth forms)

### Backend (`/backend`)
- **Node.js + Express.js** (clean MVC architecture)
- **MongoDB + Mongoose** (10 structured collections)
- **JWT + bcryptjs** (secure authentication, 12-round password hashing, HTTP-only cookie + Bearer support)
- **express-validator** (strict input validation & sanitization)
- **helmet + cors + express-rate-limit + compression + morgan**
- **Multer** (secure image & resume PDF/DOC/DOCX file uploads with MIME & size limits)
- **Nodemailer** (SMTP email notifications for contact form submissions)

---

## Project Structure

```text
My portfolio/
├── backend/
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   ├── uploads/
│   │   ├── profiles/        # Uploaded admin profile photos
│   │   ├── projects/        # Uploaded project cover images
│   │   ├── resumes/         # Uploaded resume files (PDF/DOC/DOCX)
│   │   └── seed/            # Built-in SVG cover graphics & portrait crest
│   └── src/
│       ├── app.js
│       ├── config/          # env.js, db.js
│       ├── models/          # Admin, Profile, Project, Skill, Experience, Education,
│       │                    # Certification, Achievement, Message, Resume
│       ├── controllers/     # Route logic for every API module
│       ├── routes/          # Express routers + validation rules
│       ├── middleware/      # auth, errorHandler, rateLimiter, upload, validate
│       ├── services/        # emailService (Nodemailer)
│       └── utils/           # seed.js, setupAdmin.js, sanitize.js, slugify.js, etc.
│
└── frontend/
    ├── index.html
    ├── package.json
    ├── vite.config.js
    ├── tailwind.config.js
    ├── postcss.config.js
    ├── vercel.json
    ├── .env.example
    └── src/
        ├── App.jsx
        ├── main.jsx
        ├── index.css
        ├── context/         # AuthContext.jsx
        ├── hooks/           # usePortfolio.js
        ├── services/        # api.js, portfolioService.js, adminService.js
        ├── utils/           # media.js
        ├── pages/           # HomePage, ProjectDetailPage, AdminLoginPage,
        │                    # AdminDashboardPage, NotFoundPage
        └── components/
            ├── common/      # CustomCursor, ScrollProgressBar, SectionHeader,
            │                # Modal, LoadingState, ErrorState, EmptyState, ProtectedRoute
            ├── layout/      # Navbar, Footer
            ├── three/       # NeuralBackground, ThreeErrorBoundary
            ├── sections/    # Hero, About, Skills, Projects, Experience,
            │                # Education, Certifications, Achievements, Resume, Contact
            └── admin/       # OverviewTab, ProjectsTab, SkillsTab, ExperienceTab,
                             # EducationTab, CertificationsTab, AchievementsTab,
                             # ProfileTab, ResumeTab, MessagesTab
```

---

## Featured Projects (Seeded in MongoDB)

1. **Hybrid EfficientNet and Vision Transformer for Explainable Brain Tumor Classification with Uncertainty Estimation**
2. **Cyberbullying Detection Chatbot**
3. **Student Placement Prediction System**
4. **Emotion-Based Music Recommendation System**
5. **Online Payment Fraud Detection**

> Note: Every project, skill, experience, education entry, certification, achievement, profile detail, and resume is stored in MongoDB and fully editable from the Admin Dashboard.

---

## Beginner-Friendly Local Setup

### Prerequisites
- **Node.js** `v18+` (check with `node -v`)
- **MongoDB** — either a free **MongoDB Atlas** cluster (recommended & easiest) or a local MongoDB Community Server.

### Step 1: Set up the Backend

```bash
cd backend
npm install
```

Create a `.env` file by copying `.env.example`:
```bash
cp .env.example .env
```
Edit `backend/.env` and fill in:
- `MONGODB_URI` — your MongoDB Atlas connection string (or `mongodb://127.0.0.1:27017/likhitha_portfolio`)
- `JWT_SECRET` — any long random string (32+ characters)
- `CLIENT_URL` — `http://localhost:5173`
- Optional: `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL` for live email notifications via Nodemailer (if left empty, messages are still securely saved in MongoDB and visible in the Admin Dashboard).

Seed the database with Likhitha's initial profile, 5 AI/ML projects, skills, experience, education, certifications, and achievements:
```bash
npm run seed
```

Start the backend API server:
```bash
npm run dev
```
You should see:
- `http://localhost:5000/api/health` → `{ "success": true, "database": "connected", ... }`

### Step 2: Set up the Frontend

Open a second terminal:
```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```
Open `http://localhost:5173` in your browser!

### Step 3: Create Your Secure Admin Account

No default admin password is ever hardcoded. Choose either option:

- **Option A (Browser — easiest):** Navigate to `http://localhost:5173/admin/login`. When no admin exists in MongoDB, you will see the **Initial Admin Setup** form. Create your secure email and strong password (8+ chars with uppercase, lowercase, and a number). Once created, the setup screen automatically locks itself permanently!
- **Option B (CLI):** Run inside `backend/`:
  ```bash
  npm run setup:admin
  ```

From `/admin`, you can:
- View analytics (total projects, total messages, unread count, resume downloads, category chart)
- Upload your real profile photograph & replace the monogram crest
- Upload/replace your Resume PDF so the **Download Resume** button works immediately
- Add, edit, and delete projects, skills, experience, education, certifications, and achievements
- Review, mark read/archived, and delete contact form messages

---

## REST API Documentation

Base URL: `http://localhost:5000/api`

| Method | Endpoint | Access | Description |
|--------|----------|--------|-------------|
| `GET` | `/health` | Public | API, DB, and SMTP status |
| `GET` | `/portfolio` | Public | Full aggregated portfolio payload |
| `GET` | `/auth/setup-status` | Public | Check if initial admin setup is needed |
| `POST` | `/auth/setup` | Public (1-time) | Create first admin (disabled once an admin exists) |
| `POST` | `/auth/login` | Public | Sign in and receive JWT token + cookie |
| `POST` | `/auth/logout` | Public | Clear session cookie |
| `GET` | `/auth/me` | Admin | Current authenticated admin info |
| `GET` | `/profile` | Public | Retrieve public profile |
| `PUT` | `/profile` | Admin | Update profile fields & social links |
| `POST` | `/profile/photo` | Admin | Upload profile photo (`multipart/form-data`, field `photo`) |
| `GET` | `/projects` | Public | List projects (supports `?category=&featured=&q=`) |
| `GET` | `/projects/:slugOrId` | Public | Project case study detail |
| `POST` | `/projects` | Admin | Create project (optional image field `imageFile`) |
| `PUT` | `/projects/:id` | Admin | Update project |
| `DELETE` | `/projects/:id` | Admin | Delete project |
| `GET` | `/skills` | Public | List skills |
| `POST/PUT/DELETE` | `/skills[/:id]` | Admin | Manage skills |
| `GET` | `/experience` | Public | List experience |
| `POST/PUT/DELETE` | `/experience[/:id]` | Admin | Manage experience |
| `GET` | `/education` | Public | List education |
| `POST/PUT/DELETE` | `/education[/:id]` | Admin | Manage education |
| `GET` | `/certifications` | Public | List certifications |
| `POST/PUT/DELETE` | `/certifications[/:id]` | Admin | Manage certifications |
| `GET` | `/achievements` | Public | List achievements |
| `POST/PUT/DELETE` | `/achievements[/:id]` | Admin | Manage achievements |
| `POST` | `/contact` | Public | Submit contact message (rate-limited + honeypot) |
| `GET` | `/contact` | Admin | List messages (`?status=all\|unread\|read\|archived`) |
| `PATCH` | `/contact/:id` | Admin | Update message status |
| `DELETE` | `/contact/:id` | Admin | Delete message |
| `GET` | `/resume` | Public | Metadata of active resume |
| `GET` | `/resume/download` | Public | Stream active resume & increment counter |
| `GET` | `/resume/all` | Admin | List all uploaded resumes |
| `POST` | `/resume/upload` | Admin | Upload & replace active resume (`resume` field) |
| `DELETE` | `/resume/:id` | Admin | Delete resume version |
| `GET` | `/analytics` | Admin | Dashboard KPI counts & breakdowns |

---

## Deployment Guide

### 1. Database — MongoDB Atlas
1. Create a free M0 cluster at [mongodb.com/atlas](https://www.mongodb.com/atlas).
2. Under **Database Access**, create a database user with a strong password.
3. Under **Network Access**, allow access (`0.0.0.0/0` for Render/cloud hosts).
4. Copy the connection string (`mongodb+srv://...`) and add your database name (e.g. `/likhitha_portfolio`).

### 2. Backend — Render
1. Push this repo to GitHub.
2. Create a new **Web Service** on [render.com](https://render.com) with:
   - **Root Directory:** `backend`
   - **Build Command:** `npm install`
   - **Start Command:** `npm start`
3. Add Environment Variables:
   - `NODE_ENV=production`
   - `MONGODB_URI=<your MongoDB Atlas URI>`
   - `JWT_SECRET=<random 64-char secret>`
   - `CLIENT_URL=https://your-portfolio.vercel.app`
   - `ADMIN_SETUP_SECRET=<optional extra secret phrase>`
   - `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS`, `CONTACT_RECEIVER_EMAIL`
4. Run `npm run seed` once via Render Shell (or locally pointing `MONGODB_URI` to Atlas).

> **Note on file persistence in production:** Render's free filesystem resets on redeploy. For long-term persistent uploaded photos/resumes in cloud production, attach a Render Persistent Disk mounted at `/opt/render/project/src/uploads` or swap Multer storage to Cloudinary/S3.

### 3. Frontend — Vercel
1. Import the same GitHub repo in [vercel.com](https://vercel.com).
2. Set **Root Directory:** `frontend`.
3. Add Environment Variable:
   - `VITE_API_URL=https://your-render-backend.onrender.com/api`
4. Deploy! `frontend/vercel.json` is already configured for SPA client-side routing.

---

## Security Highlights
- Passwords hashed with **bcrypt** (12 salt rounds).
- **JWT** authentication supporting both `Authorization: Bearer` headers and `HttpOnly` cookies (`SameSite=None; Secure` in production).
- **Protected Admin routes** verified on every write/delete/analytics endpoint.
- **No default admin password** — one-time setup locks automatically once created.
- **Rate limiting** on general API (300/15m), auth routes (20/15m), and contact form (10/hr).
- **NoSQL injection key stripping** (`$` / `.` / `__proto__` keys removed).
- **Honeypot anti-spam trap** on the contact form.
- **Helmet** security headers & strict **CORS** allowlist in production.
- **Secrets isolated** in `.env` — never exposed in frontend code.
