## AI Exam Generator & Career Roadmap System

Production-ready SaaS-style platform built with Next.js, Tailwind, MongoDB, OpenAI, and Google Gemini.

### Tech Stack

- **Frontend**: Next.js App Router, Tailwind CSS, Framer Motion, custom ShadCN-style UI, Lucide icons
- **Backend**: Next.js Route Handlers (Node.js), MongoDB (Mongoose), JWT auth
- **AI**: OpenAI (exam generator & chat), Google Gemini (career roadmap)

---

### 1. Prerequisites

- Node.js 18+
- MongoDB database (Atlas or self-hosted)
- OpenAI API key
- Google Gemini API key

---

### 2. Installation

```bash
git clone <your-repo-url> ai-exam-career-app
cd ai-exam-career-app

npm install
```

Create `.env` from the template:

```bash
cp .env.example .env
```

Fill in:

- `MONGODB_URI`
- `JWT_SECRET`
- `OPENAI_API_KEY`
- `GEMINI_API_KEY`

---

### 3. Development

```bash
npm run dev
```

Visit `http://localhost:3000`.

Main routes:

- `/` – Landing page
- `/auth/register` – Registration
- `/auth/login` – Login
- `/dashboard` – Dashboard overview
- `/dashboard/exams` – Question paper generator
- `/dashboard/roadmap` – Career roadmap generator
- `/dashboard/chat` – AI assistant chat

---

### 4. Production Build

```bash
npm run build
npm start
```

---

### 5. Deployment (Vercel)

1. Push the project to GitHub/GitLab/Bitbucket.
2. Create a new project on Vercel and import the repository.
3. Set environment variables in **Vercel Project → Settings → Environment Variables**:

   - `MONGODB_URI`
   - `JWT_SECRET`
   - `OPENAI_API_KEY`
   - `GEMINI_API_KEY`

4. Deploy. Vercel will:

   - Detect Next.js
   - Build with `npm run build`
   - Serve `app` directory using the App Router

---

### 6. OpenAI & Gemini Setup

#### OpenAI

1. Go to `https://platform.openai.com`.
2. Create an API key and copy it.
3. Set `OPENAI_API_KEY` in `.env` (or Vercel env).

The app uses:

- `gpt-4.1-mini` for:
  - Exam paper generation (`lib/ai/openai.ts`)
  - AI assistant chat (`app/api/chat/route.ts`)

#### Google Gemini

1. Go to `https://ai.google.dev`.
2. Enable the Gemini API and create an API key.
3. Set `GEMINI_API_KEY` in `.env` (or Vercel env).

The app uses:

- `gemini-1.5-flash` for:
  - Career roadmap generation (`lib/ai/gemini.ts`)

---

### 7. Security & Hardening

- **Auth**: JWT tokens stored as HttpOnly cookies.
- **Rate limiting**: In-memory limiter for auth and AI endpoints (`lib/rateLimiter.ts`).
- **Validation**: All major inputs validated with Zod (`lib/validators.ts`).
- **File uploads**: PDF size limited to 5MB and processed server-side (`lib/pdf.ts`).
- **Sanitization**: AI responses sanitized before rendering (`utils/sanitize.ts`, `utils/markdown.tsx`).
- **Secrets**: All secrets loaded from environment variables only.

---

### 8. Running Locally (Quick)

```bash
cd c:\Users\Janardhan\Downloads\website
npm install
cp .env.example .env
# edit .env with your real keys
npm run dev
```

Open `http://localhost:3000` in your browser.

