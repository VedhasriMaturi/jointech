# Aphro AI - Intelligent Customer Experience Platform

Aphro AI is a production-ready, decoupled full-stack platform built to solve high e-commerce/SaaS cart abandonments and generic chatbot support tickets through real-time customer sentiment detection, empathetic support responses, and automated executive business insights.

---

## 🌟 Application Architecture

```
jointech/
├── README.md
├── backend/
│   ├── schema.sql                     # Supabase PostgreSQL DDL setup script
│   ├── .env.example                   # Backend environment template
│   ├── package.json
│   └── src/
│       ├── index.js                   # Express server & CORS configuration
│       ├── config/supabase.js         # Supabase client setup
│       ├── services/gemini.service.js # Google Gemini 1.5 Flash service
│       ├── controllers/               # Auth, Chat, and Analytics logic
│       ├── middleware/                # JWT Auth & centralized error handling
│       └── routes/                    # API route definitions
└── frontend/
    ├── package.json
    ├── vite.config.js                 # Vite configuration & dev proxy
    ├── tailwind.config.js             # Styling tokens & design system
    └── src/
        ├── App.jsx                    # Router & App layout
        ├── pages/                     # Landing, Login, Register, Chat, Dashboard
        ├── components/                # Navbar, Sidebar, ChatBubble, StatCard
        └── context/AuthContext.jsx    # React Authentication Context
```

---

## 🚀 Key Features

1. **AI Support Agent with Real-Time Sentiment Detection**
   - Leverages **Google Gemini 1.5 Flash** for context-aware customer service.
   - Live sentiment tagging per message (`positive`, `neutral`, `negative`).
   - Dynamic typing streaming effect, avatar indicators, and suggested quick action chips.

2. **Executive Analytics Dashboard**
   - Aggregates support metrics, CSAT scores, and ticket trends.
   - **Recharts** interactive data visualizations: Sentiment Breakdown Pie Chart & Ticket Volume Bar Chart.
   - **Gemini Automated Executive Insights**: Auto-generates a 3-bullet strategic summary for business leaders.

3. **Production Security & Authentication**
   - JWT authentication (`jsonwebtoken`) with password hashing (`bcryptjs`).
   - Request payload validation (`zod`).
   - Strict API Key isolation: `GEMINI_API_KEY` exists exclusively in the backend `.env`.

---

## 🛠️ Step-by-Step Local Setup Guide

### 1. Database Setup (Supabase PostgreSQL)
1. Log in to [Supabase](https://supabase.com) and create a new project.
2. Open the **SQL Editor** in your Supabase dashboard.
3. Copy the contents of `backend/schema.sql` and run the script to create the necessary tables (`users`, `chat_sessions`, `chat_messages`, `analytics_summary`) and insert initial seed analytics.

---

### 2. Backend Setup (`/backend`)

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Create your `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
4. Fill in your environment credentials in `backend/.env`:
   ```env
   PORT=5000
   NODE_ENV=development
   GEMINI_API_KEY=your_google_gemini_api_key
   SUPABASE_URL=https://your-project.supabase.co
   SUPABASE_ANON_KEY=your_supabase_anon_key
   JWT_SECRET=your_jwt_secret_key
   FRONTEND_URL=http://localhost:5173
   ```
5. Start the backend development server:
   ```bash
   npm run dev
   ```
   The backend server will run on `http://localhost:5000`.

---

### 3. Frontend Setup (`/frontend`)

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Vite development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 🌐 Production Deployment Guide

### Deploying Frontend on Vercel
1. Push your repository to GitHub.
2. Log in to [Vercel](https://vercel.com) and import your repository.
3. Set the **Root Directory** to `frontend`.
4. Vercel will automatically detect Vite. Set the build command to `npm run build` and output directory to `dist`.
5. Add any environment variables if needed, then click **Deploy**.

### Deploying Backend on Render
1. Log in to [Render](https://render.com) and create a new **Web Service**.
2. Connect your GitHub repository.
3. Set the **Root Directory** to `backend`.
4. Set Build Command: `npm install`
5. Set Start Command: `node src/index.js`
6. Under **Environment Variables**, add:
   - `GEMINI_API_KEY`
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `JWT_SECRET`
   - `FRONTEND_URL` (Set to your Vercel frontend URL, e.g., `https://aphro-ai.vercel.app`)
7. Deploy the Web Service.

---

## 🔑 Demo Login Credentials (Local Preview)

- **Admin Account**: `admin@aphro.ai` / `password123`
- **Customer Account**: `demo@aphro.ai` / `password123`
