# 🚀 AI Exam Generator & Career Roadmap OS

Production-ready SaaS platform built with **Next.js 14**, **Prisma (SQLite)**, **JWT auth**, and **Google Gemini AI**.

---

## 🧱 Tech Stack

### Frontend

* Next.js 14 (App Router)
* Tailwind CSS
* Framer Motion
* Custom ShadCN-style components
* Lucide icons

### Backend

* Next.js Route Handlers (Node runtime)
* Prisma ORM
* SQLite (local dev database)
* JWT authentication

### AI

* Google Gemini (Career Roadmap + AI Assistant)
* OpenAI (Optional if enabled)

---

# 📦 1. Prerequisites

* Node.js 18+
* npm
* Google Gemini API key

---

# 🛠 2. Installation (After Git Clone)

```bash
git clone https://github.com/Janardhan912/AIVANI.git
cd AIVANI

npm install
```

---

# 🔐 3. Environment Setup

Create:

```
.env.local
```

Inside it:

```env
JWT_SECRET=your_super_secure_secret_here
GEMINI_API_KEY=your_gemini_api_key_here
```

To generate secure JWT secret:

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

---

# 🗄 4. Database Setup (Prisma + SQLite)

Generate Prisma client:

```bash
npx prisma generate
```

Create SQLite database:

```bash
npx prisma migrate dev --name init
```

This will:

* Create `prisma/dev.db`
* Apply migrations
* Sync schema

---

# ▶ 5. Start Development Server

```bash
npm run dev
```

Visit:

```
http://localhost:3000
```

---

# 🌍 Main Routes

* `/` – Landing page
* `/auth/register` – Registration
* `/auth/login` – Login
* `/dashboard` – Overview
* `/dashboard/exams` – AI Question Paper Generator
* `/dashboard/roadmap` – Career Roadmap Generator
* `/dashboard/chat` – AI Assistant

---

# 🧠 Gemini Setup

1. Go to: [https://ai.google.dev](https://ai.google.dev)
2. Create API key
3. Paste in `.env.local`:

```env
GEMINI_API_KEY=your_key_here
```

App uses:

* `gemini-1.5-flash` for:

  * Roadmap generation
  * AI Chat

---

# 🚀 Production Build

```bash
npm run build
npm start
```

---

# ☁️ Deploy on Vercel

1. Push to GitHub
2. Import project in Vercel
3. Add environment variables in:
   **Project Settings → Environment Variables**

Add:

* `JWT_SECRET`
* `GEMINI_API_KEY`

4. Deploy

---

# 🔒 Security Features

* JWT stored in HttpOnly cookies
* Prisma ORM prevents injection
* Zod validation
* Rate limiting
* Server-side PDF handling
* Environment variable secrets

---

# 🧪 Quick Start (Summary)

After cloning:

```bash
npm install
create .env.local
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```
